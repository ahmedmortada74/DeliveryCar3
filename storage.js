export const KEYS={users:'shuttle_users',settings:'shuttle_settings',bookings:'shuttle_bookings',pays:'shuttle_payments'};
export const DB={read:(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}},write:(k,v)=>localStorage.setItem(k,JSON.stringify(v))};
export const todayStr=()=>new Date().toISOString().slice(0,10);
export const monthKey=(d)=> (d||new Date()).toISOString().slice(0,7);
export function ensureOwner(){let users=DB.read(KEYS.users,[]);
  if(!users.some(u=>u.role==='owner')){
    users.push({id:crypto.randomUUID(),role:'owner',fullName:'صاحب السيارة',phone:'01000000000',pass:'owner123',pickup:''});
    DB.write(KEYS.users,users);
  }
}
