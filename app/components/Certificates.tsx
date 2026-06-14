'use client';

import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { CERTIFICATES } from '@/lib/data';

export default function Certificates() {
  const ref = useReveal<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="certificates" ref={ref} style={{ padding: 'clamp(70px, 10vw, 130px) 0' }}>
      <div className="container">
        <div className="sh reveal in">
          <div className="sh-ey">Credentials &amp; Training</div>
          <h2 className="sh-t">
            Certified <span className="gold-grad">Expertise</span>
          </h2>
          <p className="sh-d">
            Years of dedicated study across numerology, tarot, Reiki, chakra
            healing, and Vedic sciences — every reading is grounded in real training.
          </p>
        </div>

        <div className="c-grid reveal in rd2">
          {CERTIFICATES.map((cert, i) => (
            <div className="c-item" key={cert.t} onClick={() => setActive(i)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cert.img} alt={cert.t} loading="lazy" />
              <div className="c-ov">
                <div className="c-ot">{cert.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {active !== null && (
        <div className="cert-fs" onClick={() => setActive(null)}>
          <button className="cfs-cl" onClick={() => setActive(null)} aria-label="Close">✕</button>
          <div className="cfs-in" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={CERTIFICATES[active].img} alt={CERTIFICATES[active].t} />
          </div>
        </div>
      )}
    </section>
  );
}
