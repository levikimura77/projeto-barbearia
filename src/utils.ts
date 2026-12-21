import { business, type Service } from './data';

export const assetPath = (path: string) => import.meta.env.BASE_URL + path;

export const number = new Intl.NumberFormat('pt-BR');
export const money = new Intl.NumberFormat('pt-BR', { style:'currency', currency:'BRL' });
export const priceOf = (service: Service) => (service.variable ? 'A partir de ' : '') + money.format(service.price);

const recifeDate = new Intl.DateTimeFormat('en-CA', { timeZone:'America/Recife', year:'numeric', month:'2-digit', day:'2-digit' });
const recifeClock = new Intl.DateTimeFormat('en-GB', { timeZone:'America/Recife', hour:'2-digit', minute:'2-digit', hourCycle:'h23' });
export const today = () => recifeDate.format(new Date());
export const formatDate = (date: string) => date.split('-').reverse().join('/');

export function slots(date: string) {
  if (!date || date < today()) return [];
  const weekday = new Date(date + 'T12:00:00Z').getUTCDay();
  const hours = business.schedule.find(entry => entry.days.includes(weekday));
  if (!hours) return [];
  const clock = date === today() ? recifeClock.format(new Date()) : '';
  return Array.from({length:(hours.close-hours.open)*2}, (_,index) => {
    const hour = String(hours.open + Math.floor(index/2)).padStart(2,'0');
    return hour + (index % 2 ? ':30' : ':00');
  }).filter(time => time > clock);
}

export function whatsapp(message: string) {
  const phone = business.whatsapp.replace(/\D/g, '');
  return /^55[1-9]\d[2-9]\d{7,8}$/.test(phone) ? 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message) : '';
}

