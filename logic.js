import {DB,KEYS,monthKey} from './storage.js';
export function getSettings(){return DB.read(KEYS.settings,{capMorning:14,capReturn:14,requirePay:false,payLink:'',ipa:'',monthlyFare:0});}
export function setSettings(s){DB.write(KEYS.settings,s)}
export function capacityFor(trip,s){return trip==='morning'?s.capMorning:s.capReturn}
export function bookingsFor(date,trip){const all=DB.read(KEYS.bookings,[]);return all.filter(b=>b.date===date&&b.trip===trip)}
export function getPayStatus(uid,m){const pays=DB.read(KEYS.pays,[]);const p=pays.find(x=>x.userId===uid&&x.month===m);return p?.status||'unpaid'}
export function setPayStatus(uid,m,status){let pays=DB.read(KEYS.pays,[]);let p=pays.find(x=>x.userId===uid&&x.month===m);if(!p){p={id:crypto.randomUUID(),userId:uid,month:m,status:'unpaid'};pays.push(p);}p.status=status;DB.write(KEYS.pays,pays)}
export function canBook(uid,date,trip){const s=getSettings();
  if(DB.read(KEYS.bookings,[]).some(b=>b.userId===uid && b.date===date && b.trip===trip)) return {ok:false,msg:'لديك حجز بالفعل لهذه الرحلة'};
  if(bookingsFor(date,trip).length>=capacityFor(trip,s)) return {ok:false,msg:'امتلأت المقاعد لهذه الرحلة'};
  return {ok:true};
}
export function book(uid,date,trip,eta){const chk=canBook(uid,date,trip);if(!chk.ok)throw new Error(chk.msg);const all=DB.read(KEYS.bookings,[]);all.push({id:crypto.randomUUID(),userId:uid,date,trip,eta:eta||null,createdAt:new Date().toISOString()});DB.write(KEYS.bookings,all)}
export function cancelBooking(id){let all=DB.read(KEYS.bookings,[]);all=all.filter(b=>b.id!==id);DB.write(KEYS.bookings,all)}
