'use client';

import { useReveal } from '../hooks/useReveal';
import { TAROT_TIMELINE } from '@/lib/data';

export default function TarotHistory() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section ref={ref} style={{ padding: 'clamp(70px, 10vw, 130px) 0' }}>
      <div className="container th-in" style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 'clamp(28px, 5.5vw, 80px)' }}>
        <div className="reveal in">
          <div className="sh-ey">A Living Tradition</div>
          <h2 className="th-lead">
            The <span className="gold-grad">History</span> of Tarot
          </h2>
          <p className="th-body">
            Tarot began as a card game in 15th-century Italy, played by nobility
            with hand-painted decks worth small fortunes. It wasn&apos;t until the
            18th century that mystics began to see something more — a mirror
            for the soul, a map of the human journey from innocence to wholeness.
          </p>
          <p className="th-body">
            Today, tarot is practiced across the globe — not as fortune-telling,
            but as a tool for reflection, intuition, and self-discovery. Each of
            the 78 cards carries archetypal wisdom drawn from astrology, numerology,
            and the Kabbalah&apos;s Tree of Life.
          </p>
          <div className="th-pull">
            &ldquo;The cards don&apos;t tell your future — they illuminate your present
            so clearly that the future becomes a choice.&rdquo;
          </div>
        </div>

        <div className="th-tl reveal in rd2">
          {TAROT_TIMELINE.map((ev) => (
            <div className="th-ev" key={ev.yr}>
              <div className="th-yr">{ev.yr}</div>
              <div>
                <div className="th-et">{ev.title}</div>
                <div className="th-ed">{ev.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
