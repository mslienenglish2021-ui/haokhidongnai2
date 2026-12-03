import type { Lang, T } from '../content';
import { BRANDS, UI } from '../content';

export const tr = (t: T, lang: Lang) => t[lang];

// Main line in the chosen language, a small italic line in the other one.
export function Bi({ t, lang, className, center }: { t: T; lang: Lang; className?: string; center?: boolean }) {
  const other: Lang = lang === 'vi' ? 'en' : 'vi';
  return (
    <div className={className} style={center ? { textAlign: 'center' } : undefined}>
      <p>{t[lang]}</p>
      <div className="en">{t[other]}</div>
    </div>
  );
}

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#9F5234" strokeWidth="2" strokeLinejoin="round">
    <path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" />
  </svg>
);

export function TopBar({ n, lang, setLang, go }: { n: number; lang: Lang; setLang: (l: Lang) => void; go: (n: number) => void }) {
  return (
    <header className="top">
      <button className="ic" aria-label="Trang chủ / Home" onClick={() => go(1)}>
        <HomeIcon />
      </button>
      <div className="pg">
        {tr(UI.page, lang)} {n} / 7
      </div>
      <div className="lang" role="group" aria-label="Ngôn ngữ / Language">
        <button className={lang === 'vi' ? 'on' : ''} onClick={() => setLang('vi')}>VI</button>
        <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
      </div>
    </header>
  );
}

export function Divider({ color }: { color?: string }) {
  return (
    <div className="hr">
      <i style={color ? { background: color } : undefined} />
    </div>
  );
}

export function Nav({ lang, back, next, nextLabel, color }: { lang: Lang; back: () => void; next: () => void; nextLabel: string; color: string }) {
  return (
    <nav className="nav">
      <button className="back" onClick={back}>‹ {tr(UI.back, lang)}</button>
      <button className="next" style={{ background: color }} onClick={next}>{nextLabel} ›</button>
    </nav>
  );
}

// 7 dots on a gold line; pages 3–6 are the 4 booth stamps, filled once visited.
export function Progress({ n, visited, go }: { n: number; visited: string[]; go: (n: number) => void }) {
  return (
    <div className="prog">
      {Array.from({ length: 7 }, (_, i) => i + 1).map((p) => {
        if (p >= 3 && p <= 6) {
          const b = BRANDS[p - 3];
          const done = visited.includes(b.id);
          const on = p === n;
          const style: React.CSSProperties = on
            ? { borderStyle: 'solid', borderColor: b.color, color: b.color, boxShadow: `0 0 0 3px #fffaf0,0 0 0 4.5px ${b.color}` }
            : done
              ? { borderStyle: 'solid', background: b.color, borderColor: b.color, color: '#fff' }
              : {};
          return (
            <button key={p} className="st" style={style} onClick={() => go(p)} aria-label={b.name}>
              {done && !on ? '✓' : b.short}
            </button>
          );
        }
        return <button key={p} className={p === n ? 'dot on' : 'dot'} onClick={() => go(p)} aria-label={`${p}`} />;
      })}
    </div>
  );
}
