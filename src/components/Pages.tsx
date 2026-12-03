import { useState } from 'react';
import type { Brand, Lang } from '../content';
import { BOOTH, BRANDS, JOURNEY, THANKS, UI, WELCOME } from '../content';
import { Landscape, Logo, ProduceIcon } from './Art';
import { Bi, Divider, Nav, tr } from './Chrome';

type PageProps = { lang: Lang; go: (n: number) => void; visited: string[] };

// Festival logo file, or the OCOP wordmark drawn in text until it is uploaded.
function FestivalLogo() {
  const [i, setI] = useState(0);
  const ext = ['png', 'jpg', 'jpeg', 'webp'];
  if (i < ext.length) return <img className="festival" src={`img/festival.${ext[i]}`} alt="Festival OCOP Đồng Nai 2026" onError={() => setI(i + 1)} />;
  return (
    <div className="festival-text" aria-label="Festival OCOP Đồng Nai 2026">
      <div className="lux f1">Festival</div>
      <div className="ocop">
        <span style={{ color: '#9F5234' }}>O</span>
        <span style={{ color: '#0A7943' }}>C</span>
        <span style={{ color: '#175DA9' }}>O</span>
        <span style={{ color: '#F8A41E' }}>P</span>
      </div>
      <div className="lux f2">
        Đồng Nai <b>2026</b>
      </div>
    </div>
  );
}

/* ---------- Page 1 · Welcome ---------- */
export function Welcome({ lang, go }: PageProps) {
  return (
    <>
      <div className="logos">
        <img src="img/truong.png" alt="Trường THCS Hùng Vương" />
        <img src="img/haokhi.png" alt="Hào khí Đồng Nai" />
      </div>
      <div className="hero">
        <div className="sun" />
        <FestivalLogo />
      </div>
      <Landscape height={70} />
      <div className="pad">
        <div className="lux hook">{tr(WELCOME.hook, lang)}</div>
        <div className="hooksub">{tr(WELCOME.hookSub, lang)}</div>
        <div className="kick" style={{ marginTop: 8 }}>{tr(WELCOME.market, lang)}</div>
        <Divider />
        <Bi t={WELCOME.intro} lang={lang} />
        <div className="card ocop-card">
          <div className="ocop-badge">
            <div>
              3–5
              <br />
              <span>★★★</span>
            </div>
          </div>
          <div>
            <div className="h3">{tr(WELCOME.ocopTitle, lang)}</div>
            <Bi t={WELCOME.ocopBody} lang={lang} className="small" />
          </div>
        </div>
        <div className="four">{tr(WELCOME.four, lang)}</div>
        <div className="en" style={{ textAlign: 'center' }}>{tr(WELCOME.fourSub, lang)}</div>
        <div className="grid4">
          {BRANDS.map((b, i) => (
            <button key={b.id} className="bcard" style={{ borderColor: b.color }} onClick={() => go(i + 3)}>
              <div className="bimg">
                <Logo src={b.logo} alt={b.name} color={b.color} />
              </div>
              <div className="bbar" style={{ background: b.color }}>
                <span>
                  {tr(UI.booth, lang)} {i + 1}
                </span>
                <span>›</span>
              </div>
            </button>
          ))}
        </div>
        <button className="btn" onClick={() => go(2)}>
          ▶ {tr(WELCOME.cta, lang)} <small>· {lang === 'vi' ? 'Let’s go!' : 'Lên đường thôi!'}</small>
        </button>
      </div>
      <Landscape height={100} />
    </>
  );
}

/* ---------- Page 2 · Journey ---------- */
const STAGE_COLORS = ['#9F5234', '#0A7943', '#175DA9', '#F8A41E'];

export function Journey({ lang, go }: PageProps) {
  return (
    <div className="pad">
      <div className="kick">{tr(JOURNEY.kicker, lang)}</div>
      <h1 className="t1">{tr(JOURNEY.title, lang)}</h1>
      <Divider />
      <div className="passport">
        <div className="pp-k">FLAVOUR PASSPORT</div>
        <div className="pp-t">{tr(JOURNEY.passport, lang)}</div>
        <div className="pp-dots">
          {BRANDS.map((b) => (
            <span key={b.id}>{b.short}</span>
          ))}
        </div>
      </div>
      <Bi t={JOURNEY.intro} lang={lang} />
      <div className="stages">
        <svg className="river" preserveAspectRatio="none" viewBox="0 0 30 100" aria-hidden="true">
          <path d="M15 0 C30 15 0 30 15 50 S30 85 15 100" stroke="#5BA7C9" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".55" />
        </svg>
        {JOURNEY.stages.map((s, i) => {
          const c = STAGE_COLORS[i];
          return (
            <div className="stage" key={s.tag}>
              <div className="num" style={{ background: c, boxShadow: `0 0 0 3px #fffaf0,0 0 0 4.5px ${c}` }}>{i + 1}</div>
              <div className="card">
                <span className="tag" style={{ background: c }}>{s.tag}</span>
                <div className="h3" style={{ marginTop: 6 }}>{tr(s.title, lang)}</div>
                {i === 1 && (
                  <div className="www">
                    {JOURNEY.www.map((w) => (
                      <div key={w.k}>
                        <span>{w.icon}</span>
                        <b>{w.k}</b>
                        <small>{tr(w.q, lang)}</small>
                      </div>
                    ))}
                  </div>
                )}
                <Bi t={s.body} lang={lang} className="small" />
              </div>
            </div>
          );
        })}
      </div>
      <div className="note">
        💬 <b>{tr(JOURNEY.tipLabel, lang)}</b> {tr(JOURNEY.tip, lang)}
      </div>
      <div className="quote-line">“{tr(JOURNEY.quote, lang)}”</div>
      <Nav lang={lang} back={() => go(1)} next={() => go(3)} nextLabel={tr(UI.toBooth1, lang)} color="#0D5949" />
    </div>
  );
}

/* ---------- Pages 3–6 · Booths ---------- */
function BrandDeco({ id }: { id: string }) {
  if (id === 'mui') return <div className="deco-mui" />;
  if (id === 'gaigai') return <div className="deco-spikes" />;
  if (id === 'origin')
    return (
      <svg className="deco-flight" viewBox="0 0 360 190" preserveAspectRatio="none" aria-hidden="true">
        <path d="M10 170 C80 120 60 40 170 30 S300 60 350 10" fill="none" stroke="#9EC3D6" strokeWidth="3" strokeDasharray="7 7" />
      </svg>
    );
  return null;
}

function BrandDivider({ b }: { b: Brand }) {
  if (b.id === 'mui')
    return (
      <div className="div-mui">
        {Array.from({ length: 5 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
    );
  if (b.id === 'gaigai') return <div className="div-spikes" />;
  if (b.id === 'origin')
    return (
      <div className="div-pin">
        <svg width="200" height="18" viewBox="0 0 200 18" aria-hidden="true">
          <path d="M0 9 H80" stroke="#C9A25B" strokeDasharray="5 5" />
          <path d="M120 9 H200" stroke="#C9A25B" strokeDasharray="5 5" />
          <path d="M100 1 a6 6 0 0 1 6 6 c0 5-6 10-6 10 s-6-5-6-10 a6 6 0 0 1 6-6z" fill="#6B3A22" />
          <circle cx="100" cy="7" r="2.3" fill="#fff" />
        </svg>
      </div>
    );
  return <Divider color={b.color} />;
}

const HERO_BG: Record<string, string> = {
  mui: 'linear-gradient(160deg,#FCE2B8,#F6C47A)',
  gaigai: '#FDE3E3',
  naipantry: '#A63A22',
  origin: 'linear-gradient(180deg,#E4F0F4,#F4EFD9)',
};
const SLOGAN_BG: Record<string, React.CSSProperties> = {
  mui: { background: 'linear-gradient(135deg,#E58A2E,#C9A227)' },
  gaigai: { background: '#D7323F', boxShadow: 'inset 0 -6px 0 #7AA02B' },
  naipantry: { background: '#A63A22' },
  origin: { background: '#6B3A22', outline: '2px dashed #E8D3A8', outlineOffset: -8 },
};

export function BoothPage({ lang, go, visited, index }: PageProps & { index: number }) {
  const b = BRANDS[index];
  const n = index + 3;
  const done = visited.includes(b.id);
  const nextLabel = index < 3 ? `${tr(UI.booth, lang)} ${index + 2}` : tr(UI.thanks, lang);
  return (
    <>
      <div className={`bhero bhero-${b.id}`} style={{ background: HERO_BG[b.id] }}>
        <BrandDeco id={b.id} />
        <div className="blogo">
          <Logo src={b.logo} alt={b.name} color={b.color} />
        </div>
        <div className="booth" style={{ color: b.color }}>
          {tr(UI.booth, lang)} {index + 1} · {lang === 'vi' ? 'BOOTH' : 'GIAN'} {index + 1}
        </div>
      </div>
      <div className="pad">
        <h1 className="quote" style={{ color: b.color }}>“{tr(b.quote, lang)}”</h1>
        <div className="en" style={{ textAlign: 'center' }}>{b.quote[lang === 'vi' ? 'en' : 'vi']}</div>
        <BrandDivider b={b} />
        <section className="card">
          <h2 className="h3" style={{ color: b.color }}>{tr(b.storyTitle, lang)}</h2>
          <Bi t={b.story} lang={lang} />
        </section>
        <section className="card">
          <h2 className="h3" style={{ color: b.color }}>{tr(BOOTH.products, lang)}</h2>
          <div className={b.id === 'naipantry' ? 'prods jar' : 'prods'}>
            {b.products.map((p) => (
              <div key={p.icon}>
                <span className="pic">
                  <ProduceIcon name={p.icon} />
                </span>
                {tr(p.name, lang)}
              </div>
            ))}
          </div>
          <Bi t={b.places} lang={lang} className="small places" />
        </section>
        <section className="card seal">
          <div className="s" style={{ borderColor: b.color, color: b.color }}>
            <b>★</b>
            {b.markLabel}
          </div>
          <div>
            <h2 className="h3" style={{ color: b.color, margin: 0 }}>{tr(b.markTitle, lang)}</h2>
            <Bi t={b.mark} lang={lang} className="small" />
          </div>
        </section>
        <div className="slog" style={SLOGAN_BG[b.id]}>
          <div className="v">{tr(b.slogan, lang)}</div>
          <div className="e">{b.slogan[lang === 'vi' ? 'en' : 'vi']}</div>
        </div>
        <Bi t={{ vi: '👉 ' + b.cta.vi, en: '👉 ' + b.cta.en }} lang={lang} />
        <div className="stamp">
          <div className="c" style={done ? { background: b.color, borderColor: b.color, color: '#fff', borderStyle: 'solid' } : { borderColor: b.color + '88', color: b.color }}>
            {done ? '✓' : b.short}
          </div>
          <p>
            <b style={{ color: b.color }}>{done ? tr(BOOTH.stampDone, lang) : tr(BOOTH.stampTitle, lang)}</b>
            <br />
            {tr(BOOTH.stampBody, lang)}
          </p>
        </div>
        <Nav lang={lang} back={() => go(n - 1)} next={() => go(n + 1)} nextLabel={nextLabel} color={b.color} />
      </div>
    </>
  );
}

/* ---------- Page 7 · Thanks ---------- */
const PINS: [number, number][] = [
  [90, 70],
  [170, 60],
  [220, 120],
  [120, 135],
];

// Shows public/img/bando.(jpg|png|jpeg|webp) with a pin on every home commune of
// each booth's products (positions in % of the map image); until the file
// exists, a simple drawn map with 4 pins.
const MAP_EXT = ['jpg', 'png', 'jpeg', 'webp'];
const MAP_PINS: Record<string, [string, number, number][]> = {
  mui: [['Tân Triều', 32.5, 70.7], ['La Ngà', 58.0, 64.1], ['Bàu Hàm', 48.8, 69.5], ['Gia Kiệm', 53.6, 70.4]],
  gaigai: [['Bình Lộc', 57.4, 72.6], ['Xuân Quế', 53.4, 78.1], ['Cẩm Mỹ', 60.3, 80.1]],
  naipantry: [['Lộc Ninh', 22.1, 32.3], ['Bù Đăng', 59.6, 34.1], ['Định Quán', 65.3, 64.5], ['Long Khánh', 59.9, 74.3]],
  origin: [['Bù Gia Mập', 54.5, 16.9], ['Bình Phước', 37.5, 47.0], ['Phú Riềng', 39.3, 39.6], ['Đồng Xoài', 30.9, 46.8]],
};
const REGIONS: Record<string, { vi: string; en: string }> = {
  mui: { vi: 'Tây & trung tâm', en: 'West & centre' },
  gaigai: { vi: 'Quanh Long Khánh', en: 'Around Long Khánh' },
  naipantry: { vi: 'Đông & Đông Bắc', en: 'East & Northeast' },
  origin: { vi: 'Phía Bắc', en: 'North' },
};

function FlavourMap({ visited, lang }: { visited: string[]; lang: Lang }) {
  const [i, setI] = useState(0);
  if (i < MAP_EXT.length) {
    return (
      <>
        <a className="map-wrap" href={`img/bando.${MAP_EXT[i]}`} target="_blank" rel="noreferrer">
          <img className="map-img" src={`img/bando.${MAP_EXT[i]}`} alt={tr(THANKS.map, lang)} onError={() => setI(i + 1)} />
          {BRANDS.flatMap((b) =>
            MAP_PINS[b.id].map(([place, x, y]) => (
              <span
                key={b.id + place}
                className="map-pin"
                title={`${b.name} · ${place}`}
                style={{ left: `${x}%`, top: `${y}%`, background: b.color, opacity: visited.includes(b.id) ? 1 : 0.4 }}
              />
            )),
          )}
        </a>
        <div className="map-hint">{lang === 'vi' ? 'Chạm vào bản đồ để phóng to' : 'Tap the map to zoom in'}</div>
        <div className="map-legend">
          {BRANDS.map((b) => {
            const on = visited.includes(b.id);
            return (
              <div key={b.id} style={{ opacity: on ? 1 : 0.45 }}>
                <i style={{ background: b.color }}>{on ? '✓' : ''}</i>
                <span>
                  <b style={{ color: b.color }}>{b.name}</b>
                  <br />
                  {tr(REGIONS[b.id], lang)}
                </span>
              </div>
            );
          })}
        </div>
      </>
    );
  }
  return (
    <svg viewBox="0 0 300 200" style={{ width: '100%' }} aria-hidden="true">
      <path d="M40 40 C90 10 150 30 190 20 S270 40 275 90 S250 170 190 180 S80 190 50 150 S10 70 40 40Z" fill="#E7F1DF" stroke="#0A7943" strokeWidth="2" />
      <path d="M60 170 C120 130 160 150 200 110 S260 60 290 60" stroke="#5BA7C9" strokeWidth="5" fill="none" opacity=".6" />
      {BRANDS.map((b, i) => {
        const [x, y] = PINS[i];
        const on = visited.includes(b.id);
        return (
          <g key={b.id} transform={`translate(${x} ${y})`} opacity={on ? 1 : 0.35}>
            <path d="M0 -24 a10 10 0 0 1 10 10 c0 8-10 16-10 16 s-10-8-10-16 a10 10 0 0 1 10-10z" fill={b.color} />
            <circle cy="-14" r="4" fill="#fff" />
          </g>
        );
      })}
    </svg>
  );
}

export function Thanks({ lang, go, visited }: PageProps) {
  const count = BRANDS.filter((b) => visited.includes(b.id)).length;
  return (
    <>
      <div className="pad" style={{ textAlign: 'center' }}>
        <div className="kick">{tr(THANKS.kicker, lang)}</div>
        <h1 className="lux thanks">{tr(THANKS.title, lang)}</h1>
        <div className="thanks-sub">{tr(THANKS.sub, lang)}</div>
        <div className="en">{THANKS.sub[lang === 'vi' ? 'en' : 'vi']}</div>
        <Divider />
        <div className="card" style={{ padding: 10 }}>
          <h2 className="h3" style={{ textAlign: 'center' }}>{tr(THANKS.map, lang)}</h2>
          <FlavourMap visited={visited} lang={lang} />
          <div className="pill">
            {count} / 4 {tr(THANKS.done, lang)}
          </div>
        </div>
        <Bi t={THANKS.body} lang={lang} />
        <div className="gratitude">{tr(THANKS.gratitude, lang)}</div>
        <div className="quote-line">“{tr(THANKS.quote, lang)}”</div>
        <div className="motto">{tr(THANKS.motto, lang)}</div>
        <div className="en">{THANKS.motto[lang === 'vi' ? 'en' : 'vi'].replace('\n', ' ')}</div>
        <button className="back home-btn" onClick={() => go(1)}>↺ {tr(UI.home, lang)}</button>
        <div className="place">{tr(THANKS.place, lang)}</div>
      </div>
      <Landscape height={100} />
    </>
  );
}
