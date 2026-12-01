const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const contract=require('../docs/backend-openapi.json');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('documented endpoints for foundation',()=>{
 for(const [method,p] of [['post','/auth/login'],['post','/auth/logout'],['post','/auth/refresh-token'],['get','/auth/profile'],['post','/auth/register'],['post','/auth/forgot-password'],['post','/auth/reset-password/{token}'],['get','/dashboard/statistics'],['get','/notification'],['get','/notification/unread-count'],['put','/notification/read-all'],['put','/notification/{id}/read']])assert.ok(contract.paths[p]?.[method],`${method} ${p}`);
});
test('list paths and role access match OpenAPI',()=>{
 const source=read('src/config/resources.ts');const rows=[...source.matchAll(/path:'([^']+)',roles:\[([^\]]+)\]/g)];assert.equal(rows.length,10);
 for(const [,p,roleList] of rows){const operation=contract.paths[p]?.get;assert.ok(operation,p);for(const role of roleList.matchAll(/'([^']+)'/g))assert.ok(operation.description.includes(role[1]),`${p} ${role[1]}`);}
});
test('same-origin API proxy uses backend v1',()=>{assert.match(read('next.config.mjs'),/\/v1\/:path\*/);assert.match(read('src/services/api-client.ts'),/credentials:'include'/);assert.doesNotMatch(read('src/services/api-client.ts'),/localStorage|sessionStorage/);});
test('reset route matches email token path',()=>assert.ok(fs.existsSync(path.join(root,'src/app/reset-password/[token]/page.tsx'))));
