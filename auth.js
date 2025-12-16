import {DB,KEYS} from './storage.js';
export function loginByPhone(phone,pass){const users=DB.read(KEYS.users,[]);return users.find(u=>u.phone===phone && u.pass===pass)||null;}
export function registerSimple({fullName,phone,pass,role,pickup}){
  if(!fullName||!phone||!pass) throw new Error('الاسم + الهاتف + كلمة المرور مطلوبة');
  if(fullName.trim().split(/\s+/).length<2) throw new Error('يجب أن يكون الاسم ثنائيًا على الأقل');
  let users=DB.read(KEYS.users,[]);
  if(users.some(u=>u.phone===phone)) throw new Error('رقم الهاتف مسجّل مسبقًا');
  if(role==='employee' && (!pickup||!pickup.trim())) throw new Error('مكان الركوب مطلوب للراكب/الموظف');
  const u={id:crypto.randomUUID(),role,fullName,phone,pass,pickup: role==='owner'? '' : pickup.trim()};
  users.push(u); DB.write(KEYS.users,users); return u;
}
