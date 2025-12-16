import {DB,KEYS,monthKey} from './storage.js';
import {getPayStatus} from './logic.js';
export function normalizeEgyptPhoneToIntl(local){ const digits=(local||'').replace(/\D+/g,''); return digits.startsWith('0')?'2'+digits:digits; }
export function checkMonthlyReminders(){const today=new Date();if(today.getDate()!==29)return;const currentMonth=monthKey(today);const users=DB.read(KEYS.users,[]);
  const unpaid=users.filter(u=>u.role!=='owner' && getPayStatus(u.id,currentMonth)!=='paid');
  if(unpaid.length===0)return;const me=JSON.parse(sessionStorage.getItem('currentUser')||'null');
  if(me&&me.role==='employee'&&getPayStatus(me.id,currentMonth)!=='paid'){alert(`تذكير: اليوم 29. اشتراك شهر ${currentMonth} غير مدفوع.`);} 
  if(me&&me.role==='owner'){alert(`تنبيه: ${unpaid.length} راكب غير مسددين لشهر ${currentMonth}.`);} }
