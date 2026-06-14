'use client';

import { Planet } from '@/lib/data';

export default function NumerologyModal({
  planet,
  onClose,
}: {
  planet: Planet;
  onClose: () => void;
}) {
  return (
    <div className="modal-ov" onClick={onClose}>
      <div className="nm-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-cl" onClick={onClose} aria-label="Close">✕</button>
        <div className="nm-hd">
          <div className="nm-gl">{planet.g}</div>
          <div>
            <div className="nm-n">{planet.n}</div>
            <div className="nm-nm">{planet.name} — {planet.pl}</div>
            <div className="nm-kws">
              {planet.kw.map((k) => (
                <span className="nm-kw" key={k}>{k}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="nm-bd">
          <div className="nm-s">Essence</div>
          <p>{planet.de}</p>

          <div className="nm-s">Element</div>
          <p>{planet.el}</p>

          <div className="nm-s">Strengths</div>
          <ul>
            {planet.st.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <div className="nm-s">Growth Areas</div>
          <ul>
            {planet.ch.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <div className="nm-s">Soul Purpose</div>
          <p>{planet.lp}</p>
        </div>
      </div>
    </div>
  );
}
