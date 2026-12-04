export type Resident={id:string;name:string;role:number|null};
export const apiBase=(import.meta.env.VITE_API_URL||'').replace(/\/$/,'');
export async function api<T>(path:string,token='',method='GET',body?:unknown):Promise<T>{if(!apiBase)throw Error('서버가 아직 연결되지 않았어요. 관리자에게 문의해 주세요.');const r=await fetch(apiBase+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});const data=await r.json();if(!r.ok)throw Error(data.error||'요청에 실패했어요.');return data as T;}
