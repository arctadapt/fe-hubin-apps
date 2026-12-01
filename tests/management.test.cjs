const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
const contract=require('../docs/backend-openapi.json');
const root=path.resolve(__dirname,'../src');
const cache=new Map();
function load(file){
 const resolved=path.resolve(root,file.endsWith('.ts')?file:`${file}.ts`);if(cache.has(resolved))return cache.get(resolved).exports;
 const module={exports:{}};cache.set(resolved,module);
 const code=ts.transpileModule(fs.readFileSync(resolved,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
 new Function('require','module','exports',code)(specifier=>specifier.startsWith('@/')?load(specifier.slice(2)):specifier.startsWith('.')?load(path.relative(root,path.resolve(path.dirname(resolved),specifier))):require(specifier),module,module.exports);return module.exports;
}
const config=load('config/management');const v=load('validations/management');const services=load('services/management-service');const client=load('services/api-client');
const row={id:'user-id',company:{id:'company-id',company_name:'Contoh'},title:'Event',full_name:'Contoh Alumni'};
const roles=['Admin','Hubin','Company','Alumni'];
function check(method,url,role){const normalized=url.replace(/user-id|company-id/g,'{id}');const op=contract.paths[normalized]?.[method.toLowerCase()];assert.ok(op,`${method} ${normalized}`);assert.ok(op.description.includes(role),`${role} ${normalized}`);}
for(const section of config.managementSections)test(`${section}: operations match backend role contract`,()=>{for(const role of roles){for(const a of [...config.createActions(section,role),...config.rowActions(section,role,row,{status:'active'},'other'),...config.rowActions(section,role,row,{status:'deleted'},'other')])check(a.method,a.path,role);const related=config.relatedList(section,role,row);if(related)check('GET',related.path,role);}});
test('Hubin cannot manage users or announcements; Alumni cannot mutate management data',()=>{assert.equal(config.createActions('users','Hubin').length,0);assert.equal(config.createActions('announcements','Hubin').length,0);for(const s of config.managementSections){assert.equal(config.createActions(s,'Alumni').length,0);assert.equal(config.rowActions(s,'Alumni',row,{},'other').length,0);}});
test('company edit uses company ID, not user ID',()=>assert.equal(config.rowActions('companies','Admin',row,{},'other')[0].path,'/user/company/company-id'));
test('self-deactivation action is hidden',()=>assert.equal(config.rowActions('users','Admin',row,{},row.id).length,0));
test('deleted accounts can be activated',()=>assert.equal(config.rowActions('users','Admin',row,{status:'deleted'},'other')[0].path,'/user/user-id/activate'));
test('alumni validates NISN and chronological dates',()=>{const a=config.createActions('alumni','Admin')[0];const values={full_name:'Contoh Alumni',nisn:'0012345678',major:'RPL',start_date:'2023-07-01',end_date:'2026-06-01'};assert.deepEqual(v.validateAction(a,values),{});assert.ok(v.validateAction(a,{...values,nisn:'123'}).nisn);assert.ok(v.validateAction(a,{...values,end_date:'2022-01-01'}).end_date);});
test('edit prefill normalizes dates and does not prefill files',()=>{const a=config.rowActions('alumni','Hubin',{...row,start_date:'2023-07-01T00:00:00.000Z'}, {},'other')[0];assert.equal(v.initialValues(a).start_date,'2023-07-01');assert.equal(v.initialValues(config.rowActions('events','Hubin',row,{},'other')[0]).event_poster,undefined);});
test('file validation checks required, MIME and size',()=>{const f=config.createActions('events','Hubin')[0].fields.find(x=>x.key==='event_poster');assert.ok(v.validateField(f,undefined));assert.ok(v.validateField(f,new File(['x'],'bad.txt',{type:'text/plain'})));assert.ok(v.validateField(f,new File([new Uint8Array(5*1024*1024+1)],'big.png',{type:'image/png'})));assert.equal(v.validateField(f,new File(['x'],'good.png',{type:'image/png'})),undefined);});
test('Excel import enabled with required full name column',()=>{const a=config.createActions('alumni','Hubin').find(a=>a.path==='/auth/upload-alumni');assert.ok(!a.blocked);assert.match(a.hint,/Nama Lengkap/);});
test('event form does not invent unsupported date fields',()=>assert.deepEqual(config.createActions('events','Hubin')[0].fields.map(x=>x.key),['title','description','location','event_poster']));
test('mutation request body is allowlisted and multipart uses correct file field',async()=>{const original=global.fetch;const requests=[];global.fetch=async(url,init)=>{requests.push({url,init});return Response.json({status:200,message:'ok',data:{}});};client.setToken('test-token');try{const a=config.createActions('alumni','Admin')[0];await services.performAction(a,{full_name:' Contoh ',nisn:'0012345678',major:'RPL',start_date:'2023-01-01',end_date:'2026-01-01',role:'Admin'});assert.equal(requests[0].url,'/api/hubin/alumni-master');assert.equal(JSON.parse(requests[0].init.body).full_name,'Contoh');assert.equal(JSON.parse(requests[0].init.body).role,undefined);const event=config.createActions('events','Hubin')[0];await services.performAction(event,{title:'Test',description:'Test',location:'Test',event_poster:new File(['x'],'poster.png',{type:'image/png'})});assert.ok(requests[1].init.body instanceof FormData);assert.equal(requests[1].init.body.get('event_poster').name,'poster.png');assert.equal(requests[1].init.headers.get('content-type'),null);await services.setPresence('event-id','user-id',false);assert.deepEqual(JSON.parse(requests[2].init.body),{presence:false});}finally{global.fetch=original;client.clearToken();}});
