import { useEffect, useState } from 'react';
import type { Lang } from './content';
import { BRANDS } from './content';
import { Progress, TopBar } from './components/Chrome';
import { BoothPage, Journey, Thanks, Welcome } from './components/Pages';

// Each page has its own address (#/1 … #/7), so a QR code can open any page directly.
const readPage = () => {
  const n = parseInt(location.hash.replace(/\D/g, ''), 10);
  return n >= 1 && n <= 7 ? n : 1;
};
const load = <V,>(k: string, d: V): V => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as V) : d;
  } catch {
    return d;
  }
};

export default function App() {
  const [n, setN] = useState(readPage);
  const [lang, setLangState] = useState<Lang>(() => load<Lang>('ocop-lang', 'vi'));
  const [visited, setVisited] = useState<string[]>(() => load<string[]>('ocop-visited', []));

  useEffect(() => {
    const on = () => setN(readPage());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);

  // Opening a booth page marks its stamp on the progress bar.
  useEffect(() => {
    window.scrollTo(0, 0);
    if (n >= 3 && n <= 6) {
      const id = BRANDS[n - 3].id;
      setVisited((v) => {
        if (v.includes(id)) return v;
        const nv = [...v, id];
        localStorage.setItem('ocop-visited', JSON.stringify(nv));
        return nv;
      });
    }
  }, [n]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('ocop-lang', JSON.stringify(l));
  };
  const go = (p: number) => {
    location.hash = `/${p}`;
  };

  const props = { lang, go, visited };
  return (
    <div className="app">
      <TopBar n={n} lang={lang} setLang={setLang} go={go} />
      <main key={n} className="page">
        {n === 1 && <Welcome {...props} />}
        {n === 2 && <Journey {...props} />}
        {n >= 3 && n <= 6 && <BoothPage {...props} index={n - 3} />}
        {n === 7 && <Thanks {...props} />}
      </main>
      {n !== 1 && <Progress n={n} visited={visited} go={go} />}
    </div>
  );
}
