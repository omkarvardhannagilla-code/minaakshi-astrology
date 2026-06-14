'use client';

import { useReveal } from '../hooks/useReveal';

export default function Hero() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="hero" ref={ref}>
      <div className="orb o1" />
      <div className="orb o2" />
      <div className="orb o3" />
      <div className="container hero-in">
        <div className="reveal in">
          <div className="hero-badge">✦ Certified Vedic Astrologer &amp; Tarot Reader</div>
          <h1 className="hero-title">
            Unlock the <span className="gold-grad">Cosmic Map</span> of Your Destiny
          </h1>
          <p className="hero-sub">
            Step into a space where ancient wisdom meets modern guidance. Through
            numerology, tarot, and Vedic astrology, Minaakshi helps you understand
            your past, navigate your present, and walk confidently into your future.
          </p>
          <div className="ha">
            <a href="#contact" className="btn-p">Book a Reading</a>
            <a href="#numerology" className="btn-g">Explore Numerology</a>
          </div>
          <div className="h-stats">
            <div>
              <div className="h-snum">10+</div>
              <div className="h-slbl">Years Experience</div>
            </div>
            <div>
              <div className="h-snum">2,500+</div>
              <div className="h-slbl">Readings Done</div>
            </div>
            <div>
              <div className="h-snum">9</div>
              <div className="h-slbl">Certifications</div>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal in rd2">
          <div className="mandala-wrap">
            <svg className="msv" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
              <g style={{ transformOrigin: '200px 200px' }} className="animate-rotateSlow">
                {Array.from({ length: 12 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(200 + 150 * Math.cos((i * Math.PI * 2) / 12)).toFixed(3)}
                    cy={(200 + 150 * Math.sin((i * Math.PI * 2) / 12)).toFixed(3)}
                    r="3"
                    fill="#c9943a"
                    opacity="0.55"
                  />
                ))}
                <circle cx="200" cy="200" r="150" stroke="#c9943a" strokeOpacity="0.18" strokeWidth="1" fill="none" />
              </g>
              <g style={{ transformOrigin: '200px 200px' }} className="animate-rotateReverse">
                {Array.from({ length: 8 }).map((_, i) => (
                  <circle
                    key={i}
                    cx={(200 + 105 * Math.cos((i * Math.PI * 2) / 8)).toFixed(3)}
                    cy={(200 + 105 * Math.sin((i * Math.PI * 2) / 8)).toFixed(3)}
                    r="2"
                    fill="#b080e0"
                    opacity="0.45"
                  />
                ))}
                <circle cx="200" cy="200" r="105" stroke="#7c4fa0" strokeOpacity="0.2" strokeWidth="1" fill="none" />
              </g>
              <circle cx="200" cy="200" r="60" stroke="#c9943a" strokeOpacity="0.3" strokeWidth="1" fill="none" />
            </svg>
            <div className="mc">
              <div className="mg">✦</div>
            </div>
            <div className="gem">🔮</div>
          </div>
        </div>
      </div>
    </section>
  );
}
