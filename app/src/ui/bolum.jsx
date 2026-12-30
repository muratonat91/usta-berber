// Tanitim sayfasi bolumleri. Siralarini, metinlerini ve fotograflarini projeye gore secin; hepsini kullanmak zorunda degilsiniz.
import { useEffect, useState } from 'react';
import { ArrowRight, Menu as MenuIkon, Plus, X } from 'lucide-react';
import { Dugme } from './index.jsx';

const s = (...x) => x.filter(Boolean).join(' ');
/** foto: { src: './foto/1.jpg', alt: 'Ne gorunuyor' } */
export const Foto = ({ foto, className, oncelik }) => <img src={foto.src} alt={foto.alt || ''} loading={oncelik ? 'eager' : 'lazy'} fetchPriority={oncelik ? 'high' : undefined} decoding="async" className={s('foto', className)} style={foto.odak ? { objectPosition: foto.odak } : undefined} />;

/** baglar: [['#hizmetler', 'Hizmetler']]; eylem: dugme(ler) */
export function UstMenu({ ad, simge, baglar = [], eylem }) {
  const [acik, ac] = useState(false);
  useEffect(() => { if (!acik) return; const k = (e) => e.key === 'Escape' && ac(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [acik]);
  return (
    <header className="sticky top-0 z-40 border-b bg-zemin">
      <div className="kap flex min-h-17 items-center gap-4">
        <a href="#ust" className="flex min-h-11 min-w-0 items-center gap-2.5 font-baslik text-xl leading-tight" style={{ fontWeight: 'var(--baslik-kalin)' }}>{simge}<span className="truncate">{ad}</span></a>
        <nav aria-label="Ana menü" className="ml-auto hidden gap-1 md:flex">{baglar.map(([h, t]) => <a key={h} href={h} className="flex min-h-11 items-center rounded-ufak px-3 font-medium transition-colors hover:bg-yuzey-2">{t}</a>)}</nav>
        <div className="flex shrink-0 items-center gap-1 max-md:ml-auto">{eylem}{baglar.length > 0 && <Dugme tur="sade" ikon={acik ? X : MenuIkon} aria-label={acik ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={acik} onClick={() => ac(!acik)} className="md:hidden" />}</div>
      </div>
      {acik && <nav aria-label="Telefon menüsü" className="kap grid pb-4 md:hidden">{baglar.map(([h, t]) => <a key={h} href={h} onClick={() => ac(false)} className="flex min-h-12 items-center justify-between border-t text-lg font-medium">{t}<ArrowRight size={18} aria-hidden /></a>)}</nav>}
    </header>
  );
}
/** Ilk ekran. duzen: 'yan' (metin + fotograf ya da calisan ornek), 'tam' (fotograf ustunde), 'renk' (tema renginde zemin). children verilirse fotograf yerine o gosterilir. */
export function Acilis({ duzen = 'yan', baslik, metin, eylem, not, foto, children }) {
  const yazi = (
    <div className="gelis grid content-center justify-items-start">
      <h1 className="baslik-dev max-w-[14ch]">{baslik}</h1>
      <p className={s('mt-6 max-w-[34rem] text-xl leading-relaxed', duzen === 'yan' && 'text-yazi-2')}>{metin}</p>
      {eylem && <div className="mt-8 flex flex-wrap gap-3">{eylem}</div>}
      {not && <p className={s('mt-5', duzen === 'yan' && 'text-yazi-2')}>{not}</p>}
    </div>
  );
  if (duzen === 'tam') return (
    <section id="ust" className="relative isolate grid min-h-[min(86dvh,50rem)] items-end overflow-hidden text-white">
      <Foto foto={foto} oncelik className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(to top, rgb(8 10 14 / .88), rgb(8 10 14 / .5) 55%, rgb(8 10 14 / .2))' }} />
      <div className="kap pb-14 pt-32 md:pb-20">{yazi}</div>
    </section>
  );
  const sag = children || (foto && <div className="foto-cerceve aspect-[4/5] max-h-[40rem] w-full max-lg:aspect-[4/3]"><Foto foto={foto} oncelik /></div>);
  return (
    <section id="ust" className={duzen === 'renk' ? 'serit' : undefined}>
      <div className={s('kap grid gap-10 py-12 md:py-20 lg:gap-16', sag && 'lg:grid-cols-[1.1fr_1fr]')}>{yazi}{sag && <div className="gelis min-w-0 self-center" style={{ animationDelay: '90ms' }}>{sag}</div>}</div>
    </section>
  );
}
/** Bolum kabi. zemin: 'duz' | 'yuzey' | 'serit' (serit sayfada en cok bir kez) */
export function Bolum({ id, zemin = 'duz', baslik, metin, className, children }) {
  return (
    <section id={id} className={s('scroll-mt-17 py-16 md:py-24', zemin === 'yuzey' && 'bg-yuzey', zemin === 'serit' && 'serit')}>
      <div className={s('kap', className)}>
        {baslik && <div className="mb-10 max-w-3xl md:mb-14"><h2 className="baslik-buyuk">{baslik}</h2>{metin && <p className={s('mt-4 max-w-[38rem] text-lg', zemin !== 'serit' && 'text-yazi-2')}>{metin}</p>}</div>}
        {children}
      </div>
    </section>
  );
}
/** Hizmet / urun listesi: menu gibi okunan satirlar. ogeler: [{ ad, metin, ek }] (ek: sure, fiyat; yalniz gercekse) */
export const Liste = ({ ogeler }) => <ul className="border-t border-current/20">{ogeler.map((o) => <li key={o.ad} className="grid gap-x-10 gap-y-2 border-b border-current/20 py-6 md:grid-cols-[1fr_1.5fr_auto] md:py-8"><h3 className="text-2xl">{o.ad}</h3><p className="max-w-[36rem] text-lg opacity-85">{o.metin}</p>{o.ek && <p className="text-lg font-semibold tabular-nums">{o.ek}</p>}</li>)}</ul>;
/** Fotografli anlatim; satirlar sag-sol degisir. ogeler: [{ ad, metin, foto, eylem }] */
export const Anlatim = ({ ogeler }) => <div className="grid gap-14 md:gap-24">{ogeler.map((o, i) => <article key={o.ad} className="grid items-center gap-7 md:grid-cols-2 md:gap-14"><div className={s('foto-cerceve aspect-[4/3]', i % 2 && 'md:order-2')}><Foto foto={o.foto} /></div><div><h3 className="text-3xl md:text-4xl">{o.ad}</h3><p className="mt-4 max-w-[32rem] text-lg opacity-85">{o.metin}</p>{o.eylem && <div className="mt-6">{o.eylem}</div>}</div></article>)}</div>;
/** Gercekten sirali isler icin. ogeler: [{ ad, metin }] */
export const Adimlar = ({ ogeler }) => <ol className="grid gap-9 md:auto-cols-fr md:grid-flow-col md:gap-8">{ogeler.map((o, i) => <li key={o.ad} className="grid grid-cols-[auto_1fr] content-start gap-x-5 md:grid-cols-1 md:gap-y-5"><span className="grid size-12 place-items-center rounded-full bg-ek font-baslik text-xl font-bold text-ek-yazi" aria-hidden>{i + 1}</span><div><h3 className="text-2xl">{o.ad}</h3><p className="mt-2 max-w-[26rem] text-lg opacity-85">{o.metin}</p></div></li>)}</ol>;
/** 3-5 fotograf; ilki buyuk */
export const Galeri = ({ fotolar }) => <div className="grid grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4 md:gap-4">{fotolar.slice(0, 5).map((f, i, d) => <figure key={f.src} className={s('foto-cerceve max-md:aspect-square', i === 0 && 'col-span-2 max-md:aspect-[4/3]! md:row-span-2', d.length === 3 && i > 0 && 'md:col-span-2', d.length === 4 && i === 1 && 'md:col-span-2')}><Foto foto={f} /></figure>)}</div>;
/** ogeler: [[soru, yanit]] */
export const Sorular = ({ ogeler }) => <div className="border-t">{ogeler.map(([q, a]) => <details key={q} className="group border-b"><summary className="flex min-h-18 list-none items-center justify-between gap-6 py-4 text-xl font-semibold [&::-webkit-details-marker]:hidden">{q}<Plus size={22} className="shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden /></summary><p className="max-w-[42rem] pb-7 text-lg text-yazi-2">{a}</p></details>)}</div>;
export const AltBilgi = ({ ad, children }) => <footer className="border-t"><div className="kap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-9 text-yazi-2"><span>© {new Date().getFullYear()} {ad}</span>{children}</div></footer>;
