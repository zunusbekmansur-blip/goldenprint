import { useId } from "react";

// Векторные изображения продукции (пока нет реальных фотографий —
// замените на фото выполненных работ в /public/portfolio).
type Kind =
  | "vizitki"
  | "listovki"
  | "buklety"
  | "bannery"
  | "nakleyki"
  | "pechat-na-odezhde"
  | "suveniry"
  | "kalendari";

const G = "#D4AF37";
const GL = "#F5D77A";
const K = "#111111";
const GR = "#242424";

export function ProductArt({ kind, className }: { kind: string; className?: string }) {
  const gid = `g-${kind}-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label="Пример продукции">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={GL} />
          <stop offset="1" stopColor={G} />
        </linearGradient>
      </defs>
      {art(kind as Kind, `url(#${gid})`)}
    </svg>
  );
}

function art(kind: Kind, gold: string) {
  switch (kind) {
    case "vizitki":
      return (
        <g>
          <rect x="70" y="95" width="210" height="120" rx="8" fill="#fff" transform="rotate(-10 175 155)" />
          <rect x="120" y="85" width="210" height="120" rx="8" fill={K} transform="rotate(6 225 145)" />
          <g transform="rotate(6 225 145)">
            <circle cx="160" cy="125" r="14" fill={gold} />
            <rect x="150" y="160" width="110" height="8" rx="4" fill={gold} />
            <rect x="150" y="176" width="70" height="6" rx="3" fill="#ffffff55" />
          </g>
        </g>
      );
    case "listovki":
      return (
        <g>
          <rect x="95" y="40" width="160" height="225" rx="6" fill="#fff" transform="rotate(-8 175 150)" />
          <rect x="150" y="35" width="160" height="225" rx="6" fill={K} transform="rotate(5 230 150)" />
          <g transform="rotate(5 230 150)">
            <rect x="150" y="35" width="160" height="110" rx="6" fill={gold} />
            <text x="230" y="105" textAnchor="middle" fontSize="34" fontWeight="800" fill={K}>-30%</text>
            <rect x="170" y="165" width="120" height="10" rx="5" fill="#fff" />
            <rect x="170" y="185" width="90" height="7" rx="3" fill="#ffffff66" />
            <rect x="170" y="225" width="70" height="20" rx="10" fill={gold} />
          </g>
        </g>
      );
    case "buklety":
      return (
        <g>
          <path d="M70 70 L150 60 L150 240 L70 250 Z" fill="#fff" />
          <path d="M150 60 L230 70 L230 250 L150 240 Z" fill="#eee" />
          <path d="M230 70 L310 60 L310 240 L230 250 Z" fill={K} />
          <rect x="245" y="90" width="50" height="50" rx="25" fill={gold} />
          <rect x="245" y="160" width="50" height="6" rx="3" fill="#fff" />
          <rect x="85" y="90" width="50" height="6" rx="3" fill={GR} />
          <rect x="85" y="104" width="40" height="6" rx="3" fill="#bbb" />
          <rect x="165" y="90" width="50" height="60" rx="4" fill={gold} />
        </g>
      );
    case "bannery":
      return (
        <g>
          <rect x="30" y="70" width="340" height="150" rx="4" fill={K} />
          {[40, 360].map((x) => [80, 210].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="#888" />))}
          <text x="200" y="145" textAnchor="middle" fontSize="40" fontWeight="800" fill={gold}>GRAND OPEN</text>
          <rect x="120" y="170" width="160" height="10" rx="5" fill="#fff" />
          <rect x="60" y="220" width="4" height="60" fill="#666" />
          <rect x="336" y="220" width="4" height="60" fill="#666" />
        </g>
      );
    case "nakleyki":
      return (
        <g>
          <circle cx="140" cy="140" r="70" fill={gold} stroke="#fff" strokeWidth="8" />
          <text x="140" y="152" textAnchor="middle" fontSize="34" fontWeight="800" fill={K}>WOW</text>
          <rect x="210" y="120" width="120" height="120" rx="28" fill={K} stroke="#fff" strokeWidth="8" transform="rotate(12 270 180)" />
          <path d="M270 150 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3z" fill={gold} transform="rotate(12 270 180)" />
          <path d="M80 230 q30 -30 60 0 q30 30 60 0" stroke={GR} strokeWidth="8" fill="none" strokeLinecap="round" />
        </g>
      );
    case "pechat-na-odezhde":
      return (
        <g>
          <path d="M130 50 L170 40 Q200 65 230 40 L270 50 L330 100 L295 140 L270 120 L270 270 L130 270 L130 120 L105 140 L70 100 Z" fill={K} />
          <circle cx="200" cy="150" r="38" fill={gold} />
          <text x="200" y="160" textAnchor="middle" fontSize="26" fontWeight="800" fill={K}>GP</text>
          <rect x="160" y="205" width="80" height="8" rx="4" fill={gold} />
        </g>
      );
    case "suveniry":
      return (
        <g>
          <rect x="110" y="80" width="150" height="170" rx="16" fill="#fff" />
          <path d="M260 120 q60 0 60 50 q0 50 -60 50" stroke="#fff" strokeWidth="18" fill="none" />
          <rect x="110" y="120" width="150" height="80" fill={K} />
          <text x="185" y="172" textAnchor="middle" fontSize="28" fontWeight="800" fill={gold}>GOLDEN</text>
          <ellipse cx="185" cy="80" rx="75" ry="10" fill="#e9e9e9" />
        </g>
      );
    case "kalendari":
      return (
        <g>
          <rect x="110" y="40" width="180" height="70" rx="6" fill={K} />
          <text x="200" y="85" textAnchor="middle" fontSize="28" fontWeight="800" fill={gold}>2027</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="125" y={120 + i * 55} width="150" height="48" rx="4" fill="#fff" />
              <rect x="135" y={130 + i * 55} width="40" height="8" rx="3" fill={i === 1 ? G : GR} />
              {Array.from({ length: 7 }).map((_, j) => (
                <rect key={j} x={185 + j * 12} y={130 + i * 55} width="8" height="8" rx="2" fill="#ccc" />
              ))}
            </g>
          ))}
          <rect x="115" y="118" width="170" height="4" fill={gold} />
        </g>
      );
    default:
      return <rect x="80" y="60" width="240" height="180" rx="12" fill={gold} />;
  }
}
