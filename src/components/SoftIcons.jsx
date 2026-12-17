import { SOFT } from "../data";

export default function SoftIcons() {
  return (
    <div className="icons">
      {SOFT.map(([name, letter, light, dark], i) => (
        <div className="ico" key={name} style={{ "--i": i }}>
          <svg viewBox="0 0 120 120" role="img" aria-label={name}>
            <defs>
              <linearGradient id={`f${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
              <linearGradient id={`h${i}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".55" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
            </defs>
            <ellipse cx="60" cy="108" rx="40" ry="7" fill="#000" opacity=".18" />
            <rect x="18" y="26" width="86" height="80" rx="22" fill={dark} />
            <rect x="14" y="14" width="86" height="80" rx="22" fill={`url(#f${i})`} />
            <rect x="14" y="14" width="86" height="40" rx="22" fill={`url(#h${i})`} />
            <rect x="15" y="15" width="84" height="78" rx="21" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="1.5" />
            <text x="57" y="67" textAnchor="middle" fontFamily="Manrope,Arial,sans-serif" fontWeight="800" fontSize={letter.length > 1 ? 36 : 46} fill="#fff" stroke={dark} strokeOpacity=".5" strokeWidth="1">{letter}</text>
          </svg>
          {name}
        </div>
      ))}
    </div>
  );
}
