import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock, Instagram, Mail, MapPin, Minus, Plus, Star } from 'lucide-react';
import { business, categories, club, faq, gallery, metrics, navigation, reviews, services, space, team, type Category } from './data';
import { Action, Brand, Filters, Heading, Kicker, Modal, Photo, TextLink } from './components';
import { assetPath, money, number } from './utils';
import { useReducedMotion } from './motion';
import { PhotoCarousel } from './PhotoCarousel';
import type { BookingSelection } from './Booking';

type Book = (selection?: BookingSelection) => void;
type Frame = { name:string; src:string };
export type OpenGallery = (frames: Frame[], index: number) => void;

export function Header({ book }: {book: Book}) {
  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [active,setActive] = useState('inicio');
  const control = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)).filter(section => section !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 18);
      const current = sections.filter(section => section.getBoundingClientRect().top <= 130).sort((a,b) => b.offsetTop - a.offsetTop)[0];
      setActive(current?.id ?? 'inicio');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, {passive:true});
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <header className={'site-header' + (scrolled ? ' scrolled' : '') + (open ? ' menu-open' : '')}
    onKeyDown={event => { if (open && event.key === 'Escape') { setOpen(false); control.current?.focus(); } }}>
    <div className="container header-inner">
      <Brand/>
      <button ref={control} className="menu-toggle icon-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="navigation" aria-label={open ? 'Fechar menu' : 'Abrir menu'}><span/><span/></button>
      <nav id="navigation" aria-label="Navegação principal">
        {navigation.map(([id,label])=><a href={'#'+id} key={id} aria-current={id === active ? 'location' : undefined} onClick={()=>setOpen(false)}>{label}</a>)}
        <button className="button primary mobile-book" onClick={()=>{setOpen(false); book();}}>Agendar horário <ArrowUpRight size={17}/></button>
      </nav>
      <button className="button primary header-book" onClick={()=>book()}>Agendar horário <ArrowUpRight size={16}/></button>
    </div>
  </header>;
}

export function Hero({book}:{book:Book}) {
  return <section className="hero" id="inicio" aria-labelledby="hero-title">
    <div className="hero-visual"><picture><source media="(max-width: 490px)" srcSet={assetPath('images/hero-mobile.webp')}/><Photo name="hero" alt="" hero/></picture></div>
    <div className="container hero-inner">
      <div className="hero-copy">
        <div className="hero-kicker"><Kicker>Barbearia em Recife, PE</Kicker></div>
        <h1 id="hero-title"><span><b>Estilo não é acaso.</b></span><span className="outline-title"><b>É identidade.</b></span></h1>
        <p className="hero-description">Cortes de precisão, barba impecável e uma experiência de cuidado masculino feita para valorizar quem você é.</p>
        <div className="actions hero-actions">
          <button className="button primary" onClick={()=>book()}><CalendarDays size={17} aria-hidden="true"/>Agendar meu horário <ArrowUpRight size={17} aria-hidden="true"/></button>
          <a className="button outline" href="#servicos">Conhecer serviços <ArrowDownRight size={17} aria-hidden="true"/></a>
        </div>
      </div>
      <a className="scroll-cue" href="#numeros"><span><ArrowDown size={14} aria-hidden="true"/></span> Role para explorar</a>

    </div>
  </section>;
}

export function Stats() {
  const region = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const done = useRef(false);
  useEffect(() => {
    const node = region.current;
    if (!node || done.current || reduced) return;
    const counters = [...node.querySelectorAll<HTMLElement>('[data-count]')];
    let frame = 0;
    counters.forEach(counter => {counter.textContent = '0';});
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function count(now: number) {
        counters.forEach((counter,index) => {
          const progress = Math.min(1, Math.max(0, (now-start-index*65)/1850));
          counter.textContent = number.format(Math.round(metrics[index].value*(1-Math.pow(1-progress,3))));
        });
        if (now-start < 1850+(metrics.length-1)*65) frame = requestAnimationFrame(count);
        else done.current = true;
      }
      frame = requestAnimationFrame(count);
    }, {threshold:.28});
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      counters.forEach((counter,index) => {counter.textContent = number.format(metrics[index].value);});
    };
  }, [reduced]);
  return <section ref={region} id="numeros" className="stats" aria-label="Números ilustrativos da barbearia">
    <div className="container">
      <dl>{metrics.map(metric=><div key={metric.label}>
        <dt>{metric.label}</dt>
        <dd><span className="sr-only">{metric.plus ? 'Mais de ' : ''}{number.format(metric.value)}</span>
          <span aria-hidden="true">{metric.plus && <b>+</b>}<span data-count>{number.format(metric.value)}</span></span></dd>
      </div>)}</dl>
      <p>Indicadores ilustrativos</p>
    </div>
  </section>;
}

export function Story({book}:{book:Book}) {
  return <section id="historia" className="section story">
    <div className="container split">
      <div className="story-visual media-frame" data-reveal><Photo name="historia" alt="Barbeiro trabalhando no acabamento de um corte no salão"/></div>
      <div className="story-copy" data-reveal>
        <Kicker>Nossa história</Kicker>
        <h2>Mais que um corte.<br/> Um momento seu.</h2>
        <p>Em Recife, a Corte Nobre nasceu da vontade de trazer de volta o tempo e a atenção da barbearia de bairro. Do primeiro café ao último ajuste na nuca, a cadeira é sua e o atendimento começa com uma conversa.</p>
        <p>Nossa equipe combina tesoura, navalha e técnicas contemporâneas de degradê para trabalhar com a textura de cada cabelo. Escolhemos os produtos pelo que fazem nos fios e cuidamos do acabamento para que o resultado funcione também fora do salão.</p>
        <Action kind="outline" onClick={()=>book()}>Reserve seu momento</Action>
      </div>
    </div>
  </section>;
}

export function Services({book}:{book:Book}) {
  const [category,setCategory] = useState<Category>('Todos');
  const [expanded,setExpanded] = useState(false);
  const filtered = category === 'Todos' ? services : services.filter(service=>service.category===category);
  const visible = category === 'Todos' && !expanded ? filtered.filter(item=>item.featured) : filtered;
  return <section id="servicos" className="section light services">
    <div className="container">
      <Heading label="Serviços avulsos" title="Seu estilo, suas escolhas."><p>Do corte de precisão à transformação completa. Encontre o serviço para o visual que você quer.</p></Heading>
      <Filters values={categories} current={category} onChange={setCategory} label="Filtrar serviços"/>
      <div className="service-grid" key={category}>
        {visible.map((service,index)=><article className="service-card tile-enter" style={{'--order':Math.min(index,5)} as CSSProperties} key={service.id}>
          <div className="service-visual media-frame"><Photo name={'servico-'+service.id} alt={service.alt}/></div>
          <div className="service-body">
            <p className="card-category">{service.category}</p><h3>{service.name}</h3>
            <p className="service-description">{service.description}</p>
            <div className="service-price">{service.variable && <small>A partir de</small>}{money.format(service.price)}</div>
            <button aria-label={'Agendar ' + service.name.toLowerCase()} className="button ink" onClick={()=>book({service:service.id})}>Agendar <ArrowUpRight size={16}/></button>
          </div>
        </article>)}
      </div>
      <div className="service-tail">
        <small>Valores demonstrativos. Serviços com preço inicial dependem de avaliação.</small>
        {category === 'Todos' && <button className="text-link" aria-expanded={expanded} onClick={event=>{
          if (expanded) event.currentTarget.closest('section')?.scrollIntoView();
          setExpanded(!expanded);
        }}>{expanded ? 'Ver serviços em destaque' : 'Ver todos os serviços'} {expanded ? <Minus size={18}/> : <Plus size={18}/>}</button>}
      </div>
    </div>
  </section>;
}

export function Club({show}:{show:()=>void}) {
  return <section id="clube" className="section club">
    <div className="container club-layout" data-reveal>
      <div className="club-art">
        <Photo name="ambiente-3" alt="Cadeiras de couro junto às estações de corte"/>
        <div className="member-card"><img src={assetPath('brand/simbolo-mono.svg')} alt="" width="48" height="48"/><span>CORTE NOBRE</span><small>CLUBE PREMIUM</small><i className="stripes"/></div>
      </div>
      <div className="club-copy">
        <Kicker>Assinatura mensal</Kicker><h2>Clube Premium.</h2>
        <p>Mantenha seu corte em dia com uma mensalidade e a liberdade de marcar quantas visitas precisar.</p>
        <div className="club-price">{money.format(club.price)} <span>/ mês</span></div>
        <ul>{club.benefits.map(benefit=><li key={benefit}><Check size={17} aria-hidden="true"/>{benefit}</li>)}</ul>
        <Action onClick={show}>Quero fazer parte do clube</Action>
        <button className="plain-link" onClick={show}>Consultar condições da assinatura</button>
      </div>
    </div>
  </section>;
}

export function Gallery({open, suspended}:{open:OpenGallery; suspended:boolean}) {
  const [category,setCategory] = useState('Todos');

  const list = category === 'Todos' ? gallery : gallery.filter(item=>item.category===category);
  return <section id="galeria" className="section gallery">
    <div className="container">
      <Heading label="Galeria" title="Estilo em detalhe."><p>Degradês, clássicos, cor e barba. Explore os acabamentos de perto.</p></Heading>
      <Filters values={['Todos','Degradês','Clássicos','Coloração','Barba']} current={category} onChange={setCategory} label="Filtrar galeria"/>
      <PhotoCarousel key={category} frames={list} label="Fotos de Estilo em detalhe" open={open} suspended={suspended}/>
    </div>
  </section>;
}

export function GalleryDialog({frames, start, onClose}:{frames:Frame[]; start:number; onClose:()=>void}) {
  const [index,setIndex] = useState(start);
  const navigate = (direction:number) => setIndex(value=>(value+direction+frames.length)%frames.length);
  const frame = frames[index];
  return <Modal title={frame.name} onClose={onClose} className="gallery-modal" arrows={navigate}>
    <div className="lightbox-photo"><Photo key={frame.src} name={frame.src} alt={frame.name} /></div>
    <div className="slider-controls">
      <button className="icon-button" onClick={()=>navigate(-1)} aria-label="Foto anterior"><ArrowLeft size={20}/></button>
      <span aria-live="polite">{index+1} / {frames.length}</span>
      <button className="icon-button" onClick={()=>navigate(1)} aria-label="Próxima foto"><ArrowRight size={20}/></button>
    </div>
  </Modal>;
}

export function Team({book}:{book:Book}) {
  return <section className="section light team" id="equipe">
    <div className="container">
      <Heading label="Nossa equipe" title="Quem assina o seu corte."><p>Seis profissionais, cada um com seu jeito de trabalhar. Escolha quem vai cuidar do seu próximo corte.</p></Heading>
      <div className="team-grid">{team.map((person,index)=><article className="team-card" key={person.name} data-reveal>
        <div className="team-photo media-frame"><Photo name={'equipe-'+(index+1)} alt={person.name}/></div>
        <div className="team-body"><p className="card-category">{person.specialty} · {person.years} anos</p>
          <h3>{person.name}</h3><p>{person.bio}</p>
          <button className="text-link" onClick={()=>book({professional:person.name})}>Agendar com {person.name.split(' ')[0]}<ArrowUpRight size={17}/></button>
        </div>
      </article>)}</div>
    </div>
  </section>;
}

const spaceFrames = [2,1,3,4,5,0].map(index => space[index]);

export function Space({open, suspended}:{open:OpenGallery; suspended:boolean}) {
  return <section className="section space" aria-labelledby="space-title">
    <div className="container">
      <div className="section-heading" data-reveal><div><Kicker>Nosso ambiente</Kicker><h2 id="space-title">Conheça a casa.</h2></div>
        <p className="section-intro">Madeira, aço, cadeiras de couro e um café enquanto você espera.</p></div>
      <PhotoCarousel frames={spaceFrames} label="Fotos de Conheça a casa" open={open} suspended={suspended} captions={false}/>
    </div>
  </section>;
}

export function Testimonials() {
  const [index,setIndex] = useState(0);
  const [hovered,setHovered] = useState(false);
  const [focused,setFocused] = useState(false);
  const [paused,setPaused] = useState(false);
  const [visible,setVisible] = useState(false);
  const region = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const navigate = (direction:number) => setIndex(current=>(current+direction+reviews.length)%reviews.length);
  useEffect(()=>{
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting), {threshold:.35});
    if (region.current) observer.observe(region.current);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if (!visible || reduced || paused || hovered || focused) return;
    const timer = window.setInterval(()=>setIndex(i=>(i+1)%reviews.length),6500);
    return ()=>window.clearInterval(timer);
  },[visible,reduced,paused,hovered,focused]);
  const [name,quote] = reviews[index];
  return <section className="section reviews light" ref={region} aria-labelledby="reviews-title"
    onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)}
    onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget)) setFocused(false);}}
    onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();navigate(e.key==='ArrowLeft'?-1:1);}}}>
    <div className="container review-layout">
      <div data-reveal><Kicker>Depoimentos</Kicker><h2 id="reviews-title">Da cadeira<br/> pra rua.</h2><p className="muted">Avaliações fictícias para demonstração.</p></div>
      <div className="review-card">
        <div className="quote-body tile-enter" key={name} aria-live={focused || paused || reduced ? 'polite' : 'off'}>
          <div className="stars" role="img" aria-label="5 de 5 estrelas">{Array.from({length:5},(_,i)=><Star key={i} size={17} fill="currentColor" aria-hidden="true"/>)}</div>
          <blockquote>“{quote}”</blockquote><cite>{name}</cite>
        </div>
        <div className="review-controls" aria-label="Controles dos depoimentos">
          <div className="dots">{reviews.map(([person],i)=><button key={person} aria-current={i===index ? 'true' : undefined} aria-label={'Avaliação de '+person} onClick={()=>setIndex(i)}/>)}</div>
          {!reduced && <button className="plain-link" onClick={()=>setPaused(!paused)}>{paused?'Reproduzir':'Pausar'}</button>}
          <button className="icon-button" onClick={()=>navigate(-1)} aria-label="Depoimento anterior"><ArrowLeft size={18}/></button>
          <button className="icon-button" onClick={()=>navigate(1)} aria-label="Próximo depoimento"><ArrowRight size={18}/></button>
        </div>
      </div>
    </div>
  </section>;
}

export function Contact({book}:{book:Book}) {
  return <section className="section contact" id="contato">
    <div className="container split">
      <div className="contact-copy" data-reveal>
        <Kicker>Localização e horários</Kicker><h2>Te esperamos<br/> em Recife.</h2>
        <p><MapPin size={19}/><span><strong>{business.city}</strong><br/>{business.address || 'Localização ilustrativa. Endereço a definir.'}</span></p>
        <p><Clock size={19}/><span><strong>Horário da casa</strong><br/>{business.schedule.map(day=><span className="schedule-row" key={day.label}>{day.label} <b>{day.hours}</b></span>)}</span></p>
        <p><Mail size={19}/><span><strong>Contato demonstrativo</strong><br/>{business.email}</span></p>
        <p className="contact-services">Corte masculino, barba, acabamento, coloração e tratamentos cosméticos.</p>
        <div className="actions"><Action onClick={()=>book()}>Agendar horário</Action>
          <a className="button outline" href={business.route} target="_blank" rel="noreferrer">{business.address ? 'Traçar rota' : 'Traçar rota para Recife'} <ArrowUpRight size={17}/></a></div>
      </div>
      <div className="contact-media" data-reveal>
        <div className="media-frame"><Photo name="ambiente-1" alt="Fachada ilustrativa da Corte Nobre"/></div>
        {business.mapEmbed ? <iframe src={business.mapEmbed} title="Google Maps — Corte Nobre" loading="lazy" referrerPolicy="no-referrer-when-downgrade"/> :
          <a className="map-placeholder" href={business.mapLink} target="_blank" rel="noreferrer"><MapPin size={24}/> <span>Recife, PE<small>Mapa da cidade</small></span><ArrowUpRight size={17}/></a>}
      </div>
    </div>
  </section>;
}

export function Faq() {
  return <section className="section faq light" aria-labelledby="faq-title">
    <div className="container faq-layout">
      <div data-reveal><Kicker>Perguntas frequentes</Kicker><h2 id="faq-title">Antes de<br/> sentar na cadeira.</h2></div>
      <div className="faq-list">{faq(money.format).map(([question,answer])=><details name="perguntas" key={question}><summary>{question}<Plus size={19} aria-hidden="true"/></summary><div><p>{answer}</p></div></details>)}</div>
    </div>
  </section>;
}

export function Social({open}:{open:OpenGallery}) {
  const frames = [gallery[0],{name:'Bastidores do corte',src:'historia'},gallery[10],space[3],gallery[11]];
  return <section className="section social" aria-labelledby="social-title"><div className="container">
    <div className="section-heading" data-reveal><div><Kicker>Dentro da barbearia</Kicker><h2 id="social-title">Bastidores da Nobre.</h2></div>
      {business.instagram ? <a className="text-link" href={business.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Seguir no Instagram</a> :
        <p className="section-intro">Cortes, transformações e cenas da casa. Perfil oficial em breve.</p>}</div>
    <div className="social-grid">{frames.map((item,index)=><button className="media-frame" key={item.src} aria-label={'Ampliar: '+ item.name} onClick={()=>open(frames,index)}><Photo name={item.src} alt={item.name}/></button>)}</div>
  </div></section>;
}

export function Footer({ legal }: {legal:(kind:'privacy'|'terms')=>void}) {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><Brand/><p>Barbearia conceito em Recife. Corte de precisão, barba bem feita e cuidado que respeita seu estilo.</p></div>
      <div><h2>Navegação</h2>{navigation.slice(1).map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</div>
      <div><h2>Serviços</h2>{services.slice(0,4).map(service=><a href="#servicos" key={service.id}>{service.name}</a>)}<h2>Pagamento</h2><p>{business.payments.join(' · ')}</p></div>
      <div><h2>Atendimento</h2><p>{business.city}</p>{business.schedule.map(day=><p key={day.label}>{day.label} · {day.hours}</p>)}<p>{business.email}</p>
        {business.instagram ? <a href={business.instagram} target="_blank" rel="noreferrer">Instagram</a> : <p>Instagram em breve</p>}</div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Corte Nobre · Projeto demonstrativo</p><div>
      <button onClick={()=>legal('privacy')}>Política de privacidade</button><button onClick={()=>legal('terms')}>Termos de uso</button><TextLink href="#inicio">Voltar ao topo</TextLink>
    </div></div>
  </div></footer>;
}

export function Legal({kind,onClose}:{kind:'privacy'|'terms';onClose:()=>void}) {
  return <Modal title={kind==='privacy'?'Política de privacidade':'Termos de uso'} onClose={onClose}>
    {kind==='privacy' ? <p>Os dados preenchidos no formulário ficam na memória da página durante a sessão e são descartados ao fechar o formulário ou recarregar. Se um canal comercial estiver configurado, o envio pelo WhatsApp ocorre somente por sua ação e segue as condições desse serviço. Links externos de mapa e redes sociais seguem as políticas dos respectivos serviços.</p> :
      <p>A Corte Nobre é uma barbearia fictícia. Equipe, avaliações, imagens, estatísticas, preços e horários fazem parte da demonstração. A simulação de agendamento ou adesão ao clube não constitui reserva, contrato ou cobrança.</p>}
  </Modal>;
}

