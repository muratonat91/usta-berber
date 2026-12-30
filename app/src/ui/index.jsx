// Hazir arayuz parcalari. Yeni dugme, pencere, bildirim yazmayin; buradakileri kullanin. Simgeler: lucide-react
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import { Check, CircleAlert, Ellipsis, LoaderCircle, X } from 'lucide-react';

const s = (...x) => x.filter(Boolean).join(' ');

/** tur: ana | ek | cerceve | sade | tehlike. kucuk / buyuk boy. ikon tek basinaysa aria-label verin. href verilirse baglanti olur. */
export function Dugme({ tur = 'ana', kucuk, buyuk, ikon: Ikon, bekliyor, href, className, children, ...p }) {
  const ic = <>{bekliyor ? <LoaderCircle size={18} className="animate-spin" /> : Ikon && <Ikon size={18} strokeWidth={2} aria-hidden />}{children}</>;
  const c = s('dugme', `dugme-${tur}`, kucuk && 'dugme-kucuk', buyuk && 'dugme-buyuk', !children && 'dugme-kare', className);
  return href ? <a href={href} className={c} {...p}>{ic}</a> : <button type="button" className={c} disabled={bekliyor || p.disabled} aria-busy={bekliyor || undefined} {...p}>{ic}</button>;
}
/** Etiketli girdi. tur: metin (input turleri) | uzun (textarea) | secim (options: [deger, ad]) */
export function Alan({ ad, ipucu, hata, uzun, secenekler, className, ...p }) {
  const id = useId(), o = { id, className: 'girdi', 'aria-invalid': !!hata || undefined, 'aria-describedby': hata || ipucu ? `${id}-a` : undefined, ...p };
  return (
    <div className={s('grid content-start gap-1.5', className)}>
      <label htmlFor={id} className="text-[.925rem] font-medium">{ad}</label>
      {uzun ? <textarea {...o} /> : secenekler ? <select {...o}>{secenekler.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select> : <input {...o} />}
      {(hata || ipucu) && <p id={`${id}-a`} className={s('text-sm', hata ? 'text-tehlike' : 'text-yazi-2')}>{hata || ipucu}</p>}
    </div>
  );
}
/** Pencere; telefonda alttan acilir. acik degistikce kendisi acilir, Esc ve dis tikla kapanir. */
export function Pencere({ acik, kapat, baslik, children, genis }) {
  const r = useRef(null);
  useEffect(() => { const d = r.current; if (acik && !d.open) d.showModal(); if (!acik && d.open) d.close(); }, [acik]);
  return (
    <dialog ref={r} className="pencere" style={genis ? { width: 'min(100% - 2rem, 48rem)' } : undefined} aria-label={baslik} onClose={kapat} onMouseDown={(e) => e.target === r.current && kapat()}>
      {acik && <div className="grid gap-5 p-6"><header className="flex items-start justify-between gap-4"><h2 className="pt-1.5 text-xl font-semibold">{baslik}</h2><Dugme tur="sade" ikon={X} aria-label="Kapat" onClick={kapat} className="-mr-2" /></header>{children}</div>}
    </dialog>
  );
}
/** ogeler: [{ ad, ikon, sec, tehlike }] */
export function Menu({ ogeler, ad = 'İşlemler', className }) {
  const [acik, ac] = useState(false), r = useRef(null);
  useEffect(() => { if (!acik) return; const k = (e) => (e.type === 'keydown' ? e.key === 'Escape' : !r.current?.contains(e.target)) && ac(false); addEventListener('pointerdown', k); addEventListener('keydown', k); return () => { removeEventListener('pointerdown', k); removeEventListener('keydown', k); }; }, [acik]);
  return (
    <div ref={r} className={s('relative', className)}>
      <Dugme tur="sade" kucuk ikon={Ellipsis} aria-label={ad} aria-haspopup="menu" aria-expanded={acik} onClick={(e) => { e.stopPropagation(); ac(!acik); }} />
      {acik && <div role="menu" className="menu absolute right-0 top-full z-30 mt-1 w-max min-w-44">{ogeler.filter(Boolean).map((o) => (
        <button key={o.ad} role="menuitem" type="button" onClick={(e) => { e.stopPropagation(); ac(false); o.sec(); }} className={s('flex min-h-10 w-full items-center gap-2.5 rounded-ufak px-3 text-left hover:bg-yuzey-2', o.tehlike && 'text-tehlike')}>{o.ikon && <o.ikon size={17} aria-hidden />}{o.ad}</button>))}</div>}
    </div>
  );
}
const Bildir = createContext(() => {});
/** const bildir = useBildir(); bildir('Kaydedildi'); bildir('Olmadı', { hata: true }); bildir('Silindi', { geri: () => ... }) */
export const useBildir = () => useContext(Bildir);
export function BildirimAlani({ children }) {
  const [l, set] = useState([]), n = useRef(0);
  const bildir = useCallback((metin, o = {}) => { const id = ++n.current; set((x) => [...x.slice(-2), { id, metin, ...o }]); setTimeout(() => set((x) => x.filter((y) => y.id !== id)), o.geri ? 7000 : 4000); }, []);
  return (
    <Bildir.Provider value={bildir}>{children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-50 grid justify-items-center gap-2 px-4 max-md:bottom-24">{l.map((b) => (
        <div key={b.id} className="pointer-events-auto flex min-h-12 items-center gap-3 rounded-genis bg-yazi px-4 text-zemin shadow-ust" style={{ animation: 'belir 220ms cubic-bezier(.23,1,.32,1)' }}>
          {b.hata ? <CircleAlert size={18} aria-hidden /> : <Check size={18} aria-hidden />}<span>{b.metin}</span>{b.geri && <button className="font-semibold underline underline-offset-4" onClick={() => { b.geri(); set((x) => x.filter((y) => y.id !== b.id)); }}>Geri al</button>}
        </div>))}</div>
    </Bildir.Provider>
  );
}
export function Bos({ ikon: Ikon, baslik, children, eylem }) {
  return <div className="grid justify-items-center gap-3 rounded-genis border border-dashed px-6 py-14 text-center">{Ikon && <span className="grid size-14 place-items-center rounded-full bg-vurgu-acik text-vurgu"><Ikon size={26} aria-hidden /></span>}<h2 className="text-xl font-semibold">{baslik}</h2>{children && <p className="max-w-md text-yazi-2">{children}</p>}{eylem && <div className="mt-2">{eylem}</div>}</div>;
}
export const Iskelet = ({ className }) => <div aria-hidden className={s('iskelet', className)} />;
export const Kart = ({ className, ...p }) => <section className={s('rounded-genis border bg-yuzey p-5 shadow-kart', className)} {...p} />;
/** tur: notr | vurgu | basari | uyari | tehlike */
export function Etiket({ tur = 'notr', children }) {
  const r = { notr: 'var(--yazi-2)', vurgu: 'var(--vurgu)', basari: 'var(--basari)', uyari: 'var(--uyari)', tehlike: 'var(--tehlike)' }[tur];
  return <span className="inline-flex min-h-6 items-center rounded-full px-2.5 text-[.82rem] font-medium" style={{ color: r, background: `color-mix(in oklab, ${r} 13%, transparent)` }}>{children}</span>;
}
/** Hash yonlendirme: const [yol, git] = useYol(); yol = ['kayit', '12'] */
export function useYol() {
  const oku = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), [y, set] = useState(oku);
  useEffect(() => { const f = () => { set(oku()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  return [y, (h) => { location.hash = `/${h}`; }];
}
/** Veri yukleme: const { veri, hata, yenile } = useVeri(() => api('...'), [bagimlilik]) */
export function useVeri(getir, bag = []) {
  const [d, set] = useState({ veri: null, hata: '' }), n = useRef(0);
  const yenile = useCallback(async () => { const k = ++n.current; try { const veri = await getir(); if (k === n.current) set({ veri, hata: '' }); } catch (e) { if (k === n.current) set((x) => ({ ...x, hata: e.message })); } }, bag);
  useEffect(() => { yenile(); }, [yenile]);
  return { ...d, yenile, koy: (f) => set((x) => ({ ...x, veri: f(x.veri) })) };
}
