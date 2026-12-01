export const number=(n:number|undefined)=>n===undefined?'—':new Intl.NumberFormat('id-ID').format(n);
export const date=(s:string)=>{const d=new Date(s);return Number.isNaN(d.getTime())?s:new Intl.DateTimeFormat('id-ID',{dateStyle:'medium'}).format(d);};
export const statusNames:Record<string,string>={pending:'Menunggu',reviewed:'Ditinjau',approved:'Diterima',rejected:'Ditolak'};
