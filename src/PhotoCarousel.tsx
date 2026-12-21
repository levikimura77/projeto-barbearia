import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, ScanLine } from 'lucide-react';
import { Photo } from './components';
import { useReducedMotion } from './motion';

type Frame = { name: string; src: string };

export function PhotoCarousel({ frames, label, open, suspended, captions = true }: {
  frames: Frame[];
  label: string;
  open: (frames: Frame[], index: number) => void;
  suspended: boolean;
  captions?: boolean;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const sequence = useRef<HTMLDivElement>(null);
  const cycle = useRef(0);
  const resumeAt = useRef(0);
  const [visible, setVisible] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const reduced = useReducedMotion();
  const loops = overflow && !reduced;

  useEffect(() => {
    const view = viewport.current!;
    const strip = sequence.current!;
    const measure = () => {
      cycle.current = strip.getBoundingClientRect().width;
      const gap = Number.parseFloat(getComputedStyle(strip).columnGap);
      setOverflow(cycle.current - gap > view.clientWidth + 1);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(view);
    resize.observe(strip);
    measure();

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(view);
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!loops || !visible || paused || hovered || focused || touching || suspended) return;
    const view = viewport.current!;
    let frame = 0;
    let previous = 0;
    let distance = 0;

    function advance(now: number) {
      if (!previous || now < resumeAt.current || document.hidden) {
        distance = view.scrollLeft;
      } else {
        distance = (distance + Math.min(now - previous, 34) * 0.05) % cycle.current;
        const left = Math.round(distance);
        if (view.scrollLeft !== left) view.scrollLeft = left;
      }
      previous = now;
      frame = requestAnimationFrame(advance);
    }

    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [loops, visible, paused, hovered, focused, touching, suspended]);

  function delay() {
    resumeAt.current = performance.now() + 1300;
  }

  function move(direction: number) {
    const view = viewport.current!;
    const strip = sequence.current!;
    const card = strip.firstElementChild!.getBoundingClientRect().width;
    const step = card + Number.parseFloat(getComputedStyle(strip).columnGap);
    delay();

    if (loops && direction < 0 && view.scrollLeft < step) view.scrollLeft += cycle.current;
    if (loops && direction > 0 && view.scrollLeft >= cycle.current) view.scrollLeft -= cycle.current;
    view.scrollBy({ left: direction * step, behavior: reduced ? 'instant' : 'smooth' });
  }

  function renderFrames(copy = false) {
    return frames.map((frame, index) =>
      <button type="button" className="gallery-tile media-frame" key={frame.src} tabIndex={copy ? -1 : undefined}
        aria-label={captions ? undefined : 'Ampliar: ' + frame.name}
        onPointerDown={event => { if (copy && event.pointerType === 'mouse') event.preventDefault(); }}
        onClick={() => open(frames, index)}>
        <Photo name={frame.src} alt=""/>
        {captions ? <span>{frame.name}<ScanLine size={19} aria-hidden="true"/></span> :
          <ScanLine className="zoom-indicator" size={19} aria-hidden="true"/>}
      </button>);
  }

  return <div className="photo-carousel" role="group" aria-label={label}>
    <div className="photo-carousel-viewport" ref={viewport}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => { delay(); setTouching(false); }}
      onTouchCancel={() => { delay(); setTouching(false); }}
      onPointerUp={delay} onPointerCancel={delay} onWheel={event => { if (event.deltaX || event.shiftKey) delay(); }}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="photo-carousel-strip" ref={sequence}>{renderFrames()}</div>
      {loops && <div className="photo-carousel-strip" aria-hidden="true">{renderFrames(true)}</div>}
    </div>
    {overflow && <div className="photo-carousel-actions">
      {loops && <button type="button" className="icon-button" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Reproduzir carrossel' : 'Pausar carrossel'} title={paused ? 'Reproduzir' : 'Pausar'}>
        {paused ? <Play size={16} aria-hidden="true"/> : <Pause size={16} aria-hidden="true"/>}
      </button>}
      <button type="button" className="icon-button" aria-label="Deslizar para a esquerda" onClick={() => move(-1)}><ArrowLeft size={18} aria-hidden="true"/></button>
      <button type="button" className="icon-button" aria-label="Deslizar para a direita" onClick={() => move(1)}><ArrowRight size={18} aria-hidden="true"/></button>
    </div>}
  </div>;
}

