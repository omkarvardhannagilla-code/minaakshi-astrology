'use client';

import { useReveal } from '../hooks/useReveal';
import { SERVICES } from '@/lib/data';

export default function Services() {
  const ref = useReveal<HTMLDivElement>();
  // Duplicate for seamless looping marquee
  const doubled = [...SERVICES, ...SERVICES];

  return (
    <section id="services" ref={ref} style={{ padding: 'clamp(70px, 10vw, 130px) 0' }}>
      <div className="container srv-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(28px, 5vw, 70px)', alignItems: 'center' }}>
        <div className="reveal in">
          <div className="sh-ey">Sacred Offerings</div>
          <h2 className="sh-t" style={{ textAlign: 'left', marginBottom: '18px' }}>
            Services Crafted for <span className="gold-grad">Your Journey</span>
          </h2>
          <p className="sh-d" style={{ margin: 0, textAlign: 'left' }}>
            Each session is tailored to your unique cosmic blueprint — combining
            time-honoured techniques with intuitive, compassionate guidance.
          </p>
          <div style={{ marginTop: '28px' }}>
            <a href="#contact" className="btn-p">Reserve Your Session</a>
          </div>
        </div>

        <div className="srv-scr reveal in rd2">
          <div className="srv-tr">
            {doubled.map((s, i) => (
              <div className="srv-row" key={`${s.name}-${i}`}>
                <span className="srv-nm">{s.name}</span>
                <span className="srv-ic">{s.icon}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
