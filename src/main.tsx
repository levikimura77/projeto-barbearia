import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { Booking, ClubDialog, type BookingSelection } from './Booking';
import { Club, Contact, Faq, Footer, Gallery, GalleryDialog, Header, Hero, Legal, Services, Social, Space, Stats, Story, Team, Testimonials } from './sections';
import { useScrollPresentation } from './motion';

type Overlay =
  | { kind:'booking'; selection:BookingSelection }
  | { kind:'photos'; frames:{name:string;src:string}[]; start:number }
  | { kind:'club' }
  | { kind:'privacy'|'terms' };

function App() {
  const [overlay,setOverlay] = useState<Overlay|null>(null);
  const book = (selection:BookingSelection={})=>setOverlay({kind:'booking',selection});
  const open = (frames:{name:string;src:string}[],start:number)=>setOverlay({kind:'photos',frames,start});
  const close = ()=>setOverlay(null);
  useScrollPresentation();
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <Header book={book}/>
    <main id="conteudo" tabIndex={-1}>
      <Hero book={book}/><Stats/><Story book={book}/><Services book={book}/>
      <Club show={()=>setOverlay({kind:'club'})}/><Gallery open={open} suspended={overlay?.kind === 'photos'}/><Team book={book}/>
      <Space open={open} suspended={overlay?.kind === 'photos'}/><Testimonials/><Contact book={book}/><Faq/><Social open={open}/>
    </main>
    <Footer legal={kind=>setOverlay({kind})}/>
    {overlay?.kind==='booking' && <Booking selection={overlay.selection} onClose={close}/>}
    {overlay?.kind==='photos' && <GalleryDialog frames={overlay.frames} start={overlay.start} onClose={close}/>}
    {overlay?.kind==='club' && <ClubDialog onClose={close}/>}
    {(overlay?.kind==='privacy'||overlay?.kind==='terms') && <Legal kind={overlay.kind} onClose={close}/>}
  </>;
}

createRoot(document.getElementById('root')!).render(<App/>);

