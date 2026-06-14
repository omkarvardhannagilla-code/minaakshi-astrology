'use client';

import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { PLANETS, Planet } from '@/lib/data';
import NumerologyModal from './NumerologyModal';

export default function Numerology() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<Planet | null>(null);

  const radius = 195; // px — matches .sw width 450 / ~2.3 for desktop orbit

  return (
    <section id="numerology" ref={ref} style={{ padding: 'clamp(70px, 10vw, 130px) 0', background: 'var(--bg2)' }}>
      <div className="container">
        <div className="sh reveal in">
          <div className="sh-ey">Vedic Numerology</div>
          <h2 className="sh-t">
            The Planets of <span className="gold-grad">Numerology</span>
          </h2>
          <p className="sh-d">
            Every number from 1 to 9 carries the vibration of a celestial body.
            Tap a planet to discover what your numbers reveal about your soul&apos;s path.
          </p>
        </div>

        <div className="num-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 5vw, 70px)', alignItems: 'center' }}>
          {/* Desktop orbit */}
          <div className="sw reveal in">
            {[260, 180].map((d, idx) => (
              <div
                key={d}
                className="o-ring"
                style={{ width: `${d * 2}px`, height: `${d * 2}px` }}
              />
            ))}
            <div className="sc-ctr">
              <div className="sc-sym">✦</div>
              <div className="sc-lbl">Self</div>
            </div>
            {PLANETS.map((p, i) => {
              const angle = (i / PLANETS.length) * Math.PI * 2 - Math.PI / 2;
              const r = i % 2 === 0 ? radius : radius - 50;
              const x = (Math.cos(angle) * r).toFixed(3);
              const y = (Math.sin(angle) * r).toFixed(3);
              return (
                <button
                  key={p.n}
                  className="p-node"
                  style={{
                    left: `calc(50% + ${x}px - 24px)`,
                    top: `calc(50% + ${y}px - 24px)`,
                  }}
                  onClick={() => setActive(p)}
                  aria-label={`Number ${p.n} — ${p.name}`}
                >
                  <span className="p-gl">{p.g}</span>
                  <span className="p-nm">{p.n}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile orbit */}
          <div className="mob-orb reveal in">
            <div className="mob-ring" />
            <div className="mob-cp">
              <div className="mob-cb">
                <div className="sc-sym">✦</div>
                <div className="sc-lbl">Self</div>
              </div>
            </div>
            {PLANETS.map((p, i) => {
              const angle = (i / PLANETS.length) * Math.PI * 2 - Math.PI / 2;
              const r = 120;
              const x = (Math.cos(angle) * r).toFixed(3);
              const y = (Math.sin(angle) * r).toFixed(3);
              return (
                <button
                  key={p.n}
                  className={`mob-pl ${active?.n === p.n ? 'sel' : ''}`}
                  style={{
                    left: `calc(50% + ${x}px - 19px)`,
                    top: `calc(50% + ${y}px - 19px)`,
                  }}
                  onClick={() => setActive(p)}
                  aria-label={`Number ${p.n} — ${p.name}`}
                >
                  <span className="p-gl">{p.g}</span>
                </button>
              );
            })}
          </div>

          <div className="reveal in rd2">
            <div className="sh-ey" style={{ marginBottom: '12px' }}>Did You Know?</div>
            <h3 className="th-lead" style={{ fontSize: 'clamp(22px, 3.2vw, 36px)' }}>
              Your Life Path Number Reveals Your <span className="gold-grad">Soul&apos;s Mission</span>
            </h3>
            <p className="th-body">
              Calculated from your date of birth, your Life Path Number is the most
              important number in your numerology chart. It governs the lessons
              you&apos;re here to learn and the gifts you bring into this lifetime.
            </p>
            <p className="th-body">
              In Vedic numerology, each number from 1–9 is ruled by a planet —
              giving your personal numbers an astrological dimension that
              western numerology often overlooks.
            </p>
            <div className="th-pull">
              &ldquo;Numbers are the highest degree of knowledge. They are knowledge itself.&rdquo;
            </div>
            <a href="#contact" className="btn-g">Get Your Reading</a>
          </div>
        </div>
      </div>

      {active && <NumerologyModal planet={active} onClose={() => setActive(null)} />}
    </section>
  );
}
