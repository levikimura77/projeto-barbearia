import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CalendarCheck, ChevronLeft } from 'lucide-react';
import { business, club, services, team } from './data';
import { Action, Modal } from './components';
import { formatDate, money, priceOf, slots, today, whatsapp } from './utils';

export type BookingSelection = { service?: string; professional?: string };

export function Booking({ selection, onClose }: { selection: BookingSelection; onClose: () => void }) {
  const [form, setForm] = useState({
    service: selection.service ?? '', professional: selection.professional ?? '', date:'', time:'', name:'', phone:'',
  });
  const [step, setStep] = useState<'details'|'review'|'pending'|'done'>('details');
  const [error, setError] = useState('');
  const focusTarget = useRef<HTMLHeadingElement>(null);
  const service = services.find(item => item.id === form.service);
  const times = slots(form.date);
  const summary = [
    ['Serviço', service?.name ?? ''], ['Valor', service ? priceOf(service) : ''],
    ['Profissional', form.professional], ['Data e horário', formatDate(form.date) + ' às ' + form.time],
    ['Nome', form.name.trim()], ['Telefone', form.phone],
  ];
  const message = 'Olá, Corte Nobre! Gostaria de solicitar um agendamento.\n' + summary.map(([label,value]) => label + ': ' + value).join('\n');
  const channel = whatsapp(message);

  useEffect(() => {
    if (step !== 'details') focusTarget.current?.focus({preventScroll:true});
    if (step !== 'pending') return;
    const timer = window.setTimeout(() => setStep('done'), 400);
    return () => window.clearTimeout(timer);
  }, [step]);

  function field(key: keyof typeof form, value: string) {
    setForm(current => ({...current, [key]:value, ...(key === 'date' ? {time:''} : {})}));
    setError('');
  }

  function review(event: FormEvent) {
    event.preventDefault();
    if (!service || !form.professional || !times.includes(form.time)) {
      setError('Selecione um serviço, um profissional e um horário válido.');
      return;
    }
    if (form.name.trim().length < 2 || !/^(?:55)?[1-9]\d[2-9]\d{7,8}$/.test(form.phone.replace(/\D/g,''))) {
      setError('Informe seu nome e um telefone brasileiro com DDD.');
      return;
    }
    setStep('review');
  }

  function confirm() {
    if (!slots(form.date).includes(form.time)) {
      setError('Esse horário já passou. Escolha outro horário.');
      setStep('details');
      return;
    }
    setStep('pending');
  }

  return <Modal title="Agendar horário" onClose={onClose} className="booking">
    {step === 'details' ? <form onSubmit={review} className="booking-form">
      <p className="form-note">Horários ilustrativos no fuso de Recife. O envio é uma solicitação, sujeita à confirmação.</p>
      <label>Serviço<select required value={form.service} onChange={e=>field('service', e.target.value)}>
        <option value="">Selecione um serviço</option>
        {services.map(item => <option key={item.id} value={item.id}>{item.name} · {priceOf(item)}</option>)}
      </select></label>
      {service && <p className="selected-price" aria-live="polite">{priceOf(service)}</p>}
      <label>Profissional<select required value={form.professional} onChange={e=>field('professional', e.target.value)}>
        <option value="">Selecione um profissional</option><option>Qualquer profissional</option>
        {team.map(item => <option key={item.name}>{item.name}</option>)}
      </select></label>
      <div className="form-grid">
        <label>Data<input required type="date" min={today()} value={form.date} onChange={e=>field('date',e.target.value)}/></label>
        <label>Horário<select required disabled={!times.length} value={form.time} onChange={e=>field('time',e.target.value)}>
          <option value="">Selecione</option>{times.map(time=><option key={time}>{time}</option>)}
        </select></label>
      </div>
      {form.date && !times.length && <p className="form-note" role="status">Escolha outra data. Não há horários demonstrativos para essa seleção.</p>}
      <div className="form-grid">
        <label>Nome<input autoComplete="name" required minLength={2} maxLength={100} value={form.name} onChange={e=>field('name',e.target.value)} placeholder="Seu nome"/></label>
        <label>Telefone<input type="tel" inputMode="tel" autoComplete="tel" required maxLength={24} value={form.phone} onChange={e=>field('phone',e.target.value)} placeholder="(81) 90000-0000"/></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <Action type="submit">Revisar agendamento</Action>
    </form> : step === 'done' ? <div className="booking-success">
      <CalendarCheck size={42} aria-hidden="true"/>
      <h3 ref={focusTarget} tabIndex={-1}>{channel ? 'Solicitação pronta para envio' : 'Simulação concluída'}</h3>
      <p>{channel ? 'Envie os dados pelo WhatsApp para solicitar a confirmação do horário.' : 'Este horário é demonstrativo. Nenhum horário foi reservado e os dados não foram enviados.'}</p>
      {channel && <a className="button primary" href={channel} target="_blank" rel="noreferrer">Enviar pelo WhatsApp</a>}
    </div> : <div className="booking-review">
      <h3 ref={focusTarget} tabIndex={-1}>Confira os dados</h3>
      <dl>{summary.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <p className="form-note" role="status">{step === 'pending' ? 'Preparando sua solicitação…' : channel ? 'A confirmação acontece pelo WhatsApp.' : 'Modo demonstração. Nenhum dado será enviado.'}</p>
      <div className="actions">
        <button className="button outline" disabled={step === 'pending'} onClick={()=>setStep('details')}><ChevronLeft size={17}/> Editar</button>
        <Action disabled={step === 'pending'} onClick={confirm}>{step === 'pending' ? 'Preparando…' : channel ? 'Continuar para confirmação' : 'Confirmar simulação'}</Action>
      </div>
    </div>}
  </Modal>;
}

export function ClubDialog({ onClose }: { onClose:()=>void }) {
  const [done,setDone] = useState(false);
  const channel = whatsapp('Olá, ' + business.name + '! Tenho interesse no Clube Premium e gostaria de saber mais.');
  return <Modal title="Clube Premium" onClose={onClose}>
    <p className="club-dialog-price">{money.format(club.price)} <span>/ mês</span></p>
    <p>{club.conditions}</p>
    {done ? <p className="form-note" role="status">Interesse simulado com sucesso.</p> : channel ?
      <a className="button primary" href={channel} target="_blank" rel="noreferrer">Consultar pelo WhatsApp</a> :
      <Action onClick={()=>setDone(true)}>Simular interesse</Action>}
  </Modal>;
}

