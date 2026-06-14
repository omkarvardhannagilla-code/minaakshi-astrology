'use client';

import { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { TAROT_CARDS, TarotCard } from '@/lib/data';
import TarotModal from './TarotModal';

export default function TarotCards() {
  const ref = useReveal<HTMLDivElement>();
  const carRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<TarotCard | null>(null);
  const [dragging, setDragging] = useState(false);

  // drag-to-scroll state (refs avoid re-renders during drag)
  const dragState = useRef({ down: false, startX: 0, scrollLeft: 0, moved: false });

  function onPointerDown(e: React.PointerEvent) {
    const car = carRef.current;
    if (!car) return;
    dragState.current = {
      down: true,
      startX: e.clientX,
      scrollLeft: car.scrollLeft,
      moved: false,
    };
    setDragging(true);
  }

  function onPointerMove(e: React.PointerEvent) {
    const car = carRef.current;
    if (!car || !dragState.current.down) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;
    car.scrollLeft = dragState.current.scrollLeft - dx;
  }

  function endDrag() {
    dragState.current.down = false;
    setDragging(false);
  }

  function scrollByCard(dir: 1 | -1) {
    const car = carRef.current;
    if (!car) return;
    const cardW = car.querySelector('.tc-card')?.getBoundingClientRect().width ?? 140;
    car.scrollBy({ left: dir * (cardW + 18), behavior: 'smooth' });
  }

  function handleCardClick(card: TarotCard) {
    if (dragState.current.moved) return; // ignore click that was actually a drag
    setActive(card);
  }

  return (
    <section id="tarot" ref={ref} style={{ padding: 'clamp(70px, 10vw, 130px) 0', background: 'var(--bg3)' }}>
      <div className="container">
        <div className="sh reveal in">
          <div className="sh-ey">The Major Arcana</div>
          <h2 className="sh-t">
            22 Cards, <span className="gold-grad">Infinite Stories</span>
          </h2>
          <p className="sh-d">
            From The Fool&apos;s leap of faith to The World&apos;s triumphant completion —
            explore the archetypal journey at the heart of every tarot reading.
          </p>
        </div>
      </div>

      <div className="tc-wrap reveal in rd2">
        <div
          className={`tc-car ${dragging ? 'drag' : ''}`}
          ref={carRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
        >
          {TAROT_CARDS.map((card) => (
            <div
              className="tc-card"
              key={card.name}
              onClick={() => handleCardClick(card)}
              style={{ background: `linear-gradient(160deg, ${card.bg[0]}, ${card.bg[1]})` }}
            >
              <div className="tc-face" style={{ color: card.tc }}>
                <div className="tc-num">{card.n}</div>
                <div className="tc-sym">{card.sym}</div>
                <div className="tc-nm">{card.name}</div>
              </div>
              <div className="tc-shine" />
            </div>
          ))}
        </div>
      </div>

      <div className="tc-nav">
        <button className="tc-nbtn" onClick={() => scrollByCard(-1)} aria-label="Previous card">‹</button>
        <button className="tc-nbtn" onClick={() => scrollByCard(1)} aria-label="Next card">›</button>
      </div>

      {active && <TarotModal card={active} onClose={() => setActive(null)} />}
    </section>
  );
}
