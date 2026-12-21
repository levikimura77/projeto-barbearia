import { useEffect, useId, useRef, type ReactNode } from 'react';
import { ArrowDownRight, ArrowRight, X } from 'lucide-react';
import { assetPath } from './utils';

export function Photo({ name, alt, className, hero = false }: { name: string; alt: string; className?: string; hero?: boolean }) {
  return <img className={className} src={assetPath('images/' + name + '.webp')} alt={alt}
    loading={hero ? 'eager' : 'lazy'} decoding={hero ? 'sync' : 'async'} fetchPriority={hero ? 'high' : undefined}
    width={hero ? 1536 : undefined} height={hero ? 1024 : undefined} />;
}

export function Brand() {
  return <a className="brand" href="#inicio" aria-label="Corte Nobre — início"><img src={assetPath('brand/horizontal-escuro.svg')} width="166" height="44" alt="Corte Nobre Barbearia" /></a>;
}

export function Kicker({ children }: { children: ReactNode }) {
  return <p className="kicker"><span className="stripes" aria-hidden="true" />{children}</p>;
}

export function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <header className="section-heading" data-reveal>
    <div><Kicker>{label}</Kicker><h2>{title}</h2></div>
    {children && <div className="section-intro">{children}</div>}
  </header>;
}

export function Action({ children, onClick, kind = 'primary', type = 'button', disabled = false }: {
  children: ReactNode; onClick?: () => void; kind?: 'primary' | 'outline' | 'ink'; type?: 'button'|'submit'; disabled?: boolean
}) {
  return <button className={'button ' + kind} onClick={onClick} type={type} disabled={disabled}>{children}<ArrowRight aria-hidden="true" size={17}/></button>;
}

export function Filters<T extends string>({ values, current, onChange, label }: {
  values: readonly T[]; current: T; onChange: (value: T) => void; label: string
}) {
  return <div className="filters" role="group" aria-label={label}>
    {values.map(value => <button className="filter" type="button" key={value} aria-pressed={value === current}
      onClick={() => onChange(value)}>{value}</button>)}
  </div>;
}

export function Modal({ title, onClose, children, className = '', arrows }: {
  title:string; onClose:()=>void; children:ReactNode; className?:string; arrows?:(direction:number)=>void
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const node = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    node?.showModal();
    document.body.classList.add('dialog-open');
    return () => {
      node?.close();
      document.body.classList.remove('dialog-open');
      previous?.focus({ preventScroll:true });
    };
  }, []);
  const close = () => dialog.current?.close();
  return <dialog ref={dialog} className={'modal '+className} aria-labelledby={titleId}
    onClose={event => {
      if (event.currentTarget.open) return;
      const element = event.currentTarget;
      const animation = element.getAnimations().find(item => item instanceof CSSTransition && item.transitionProperty === 'opacity');
      if (animation) void animation.finished.then(onClose, onClose);
      else onClose();
    }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}
    onKeyDown={event => {
      if (arrows && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        event.preventDefault();
        arrows(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="modal-inner">
      <header className="modal-header"><h2 id={titleId}>{title}</h2>
        <button type="button" className="icon-button" onClick={close} aria-label="Fechar"><X size={22}/></button>
      </header>
      {children}
    </div>
  </dialog>;
}

export function TextLink({ href, children }: { href:string; children:ReactNode }) {
  return <a className="text-link" href={href}>{children}<ArrowDownRight size={19} aria-hidden="true"/></a>;
}

