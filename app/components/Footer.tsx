'use client';

import { useReveal } from '../hooks/useReveal';

const FOOTER_LINKS = [
  { label: 'Book Now', href: '#contact' },
  { label: 'Services', href: '#services' },
  { label: 'Numerology', href: '#numerology' },
  { label: 'Tarot', href: '#tarot' },
  { label: 'Credentials', href: '#certificates' },
];

export default function Footer() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <footer id="contact" ref={ref}>
      <div className="container">
        <div className="sh reveal in" style={{ marginBottom: 'clamp(34px, 5vw, 56px)' }}>
          <div className="sh-ey">Begin Your Journey</div>
          <h2 className="sh-t">
            Ready for <span className="gold-grad">Clarity?</span>
          </h2>
          <p className="sh-d">
            Use the chat assistant in the corner to ask questions or book a
            session — Minaakshi&apos;s team will personally confirm every appointment.
          </p>
        </div>

        <div className="fl-links reveal in rd2">
          {FOOTER_LINKS.map((l) => (
            <a className="fl-item" href={l.href} key={l.label}>
              <span className="fl-nm">{l.label}</span>
              <span className="fl-ar">→</span>
            </a>
          ))}
        </div>

        <div className="fl-bot reveal in rd3">
          <div className="fl-br">Minaakshi · Astrology, Numerology &amp; Tarot</div>
          <div className="fl-cp">© {new Date().getFullYear()} Minaakshi. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}
