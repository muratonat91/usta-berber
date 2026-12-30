import { useState } from 'react';
import { Alan, Dugme } from './ui/index.jsx';
import { Calendar, Check, CircleAlert } from 'lucide-react';

export default function ContactForm() {
  const [state, setState] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const body = { project_code: import.meta.env.VITE_PROJECT_CODE, ...Object.fromEntries(new FormData(form)) };
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(String(r.status));
      form.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  const hizmetSecenekleri = [
    ['sac', 'Modern Saç Kesimi'],
    ['sakal', 'Sakal Tasarımı & Sıcak Havlu'],
    ['sac-sakal', 'Saç ve Sakal Bakımı'],
    ['cilt', 'Cilt Bakımı & Arındırıcı Maske'],
    ['boya', 'Saç Boyama & Tonlama'],
    ['cocuk', 'Çocuk Saç Kesimi'],
    ['diger', 'Diğer / Danışma'],
  ];

  return (
    <form onSubmit={submit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Alan
          ad="Ad Soyad"
          name="name"
          required
          maxLength={120}
          placeholder="Adınız ve soyadınız"
          autoComplete="name"
        />
        <Alan
          ad="Telefon Numarası"
          name="phone"
          type="tel"
          required
          maxLength={40}
          placeholder="05XX XXX XX XX"
          autoComplete="tel"
        />
      </div>

      <Alan
        ad="Hizmet Tercihi"
        name="service"
        secenekler={hizmetSecenekleri}
      />

      <Alan
        ad="Tercih Edilen Gün, Saat & Notlar"
        name="message"
        uzun
        required
        maxLength={4000}
        placeholder="Hangi gün ve saat aralığında randevu istersiniz? Özel bir talebiniz varsa belirtebilirsiniz."
      />

      {/* Spam koruması honeypot alanı */}
      <input
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px]"
      />

      <Dugme
        type="submit"
        tur="ana"
        buyuk
        bekliyor={state === 'sending'}
        ikon={Calendar}
        className="w-full"
      >
        Randevu Talebi Gönder
      </Dugme>

      <div role="status" className="min-h-6">
        {state === 'sent' && (
          <div className="flex items-center gap-2.5 rounded-ufak bg-vurgu-acik p-3 text-sm font-semibold text-vurgu">
            <Check size={18} aria-hidden />
            <span>Talebiniz bize ulaştı. En kısa sürede teyit için sizinle iletişime geçeceğiz.</span>
          </div>
        )}
        {state === 'error' && (
          <div className="flex items-center gap-2.5 rounded-ufak bg-yuzey-2 p-3 text-sm font-semibold text-tehlike">
            <CircleAlert size={18} aria-hidden />
            <span>İletim sırasında bir sorun oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.</span>
          </div>
        )}
      </div>
    </form>
  );
}
