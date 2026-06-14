'use client';

import { TarotCard } from '@/lib/data';

export default function TarotModal({
  card,
  onClose,
}: {
  card: TarotCard;
  onClose: () => void;
}) {
  return (
    <div className="modal-ov" onClick={onClose}>
      <div className="tm-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-cl" onClick={onClose} aria-label="Close">✕</button>

        <div className="tm-cc">
          <div
            className="tm-3d"
            style={{
              background: `linear-gradient(160deg, ${card.bg[0]}, ${card.bg[1]})`,
              color: card.tc,
            }}
          >
            <div className="tm-sym">{card.sym}</div>
            <div className="tm-cn">{card.name}</div>
            <div className="tm-ro">{card.n}</div>
          </div>
        </div>

        <div className="tm-ic">
          <div className="tm-ey">Major Arcana · {card.n}</div>
          <h3 className="tm-ti">{card.name}</h3>
          <div className="tm-kws">
            {card.kw.map((k) => (
              <span className="tm-kw" key={k}>{k}</span>
            ))}
          </div>
          <p className="tm-de">{card.de}</p>

          <div className="tm-st">Upright</div>
          <p className="tm-me">{card.up}</p>

          <div className="tm-st">Reversed</div>
          <p className="tm-me">{card.rv}</p>

          <div className="tm-nb">
            <div className="tm-nt">Numerological &amp; Esoteric Resonance</div>
            <div className="tm-nd">{card.nu}</div>
            {(card.kb || card.el || card.pl) && (
              <div className="tm-nd" style={{ marginTop: '8px' }}>
                {card.kb && <>Hebrew Letter: {card.kb}. </>}
                {card.el && <>Element: {card.el}. </>}
                {card.pl && <>Planet/Sign: {card.pl}.</>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
