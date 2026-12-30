import { UstMenu, Acilis, Bolum, Liste, Sorular, Galeri, AltBilgi } from './ui/bolum.jsx';
import { Dugme, Kart, Etiket } from './ui/index.jsx';
import { FOTO } from './fotolar.js';
import ContactForm from './ContactForm.jsx';
import { Calendar, Clock, Scissors, ShieldCheck, Sparkles } from 'lucide-react';

const ad = 'Usta Berber';

const simge = (
  <svg className="size-8 shrink-0 text-vurgu" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect width="48" height="48" rx="10" fill="currentColor" />
    <path
      d="M14 36 C14 36, 17 31, 20 28 L30 18 C32 16, 35 16, 36 17 C37 18, 37 21, 35 23 L25 33 C22 36, 17 39, 14 36 Z"
      stroke="var(--ek)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="34" r="2" fill="var(--ek)" />
    <path
      d="M22 26 L12 16 C10.5 14.5, 10.5 12, 12 10.5 C13.5 9, 16 9, 17.5 10.5 L27 20"
      stroke="var(--ek)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="13" cy="12" r="3" stroke="var(--ek)" strokeWidth="2" />
    <circle cx="34" cy="33" r="3" stroke="var(--ek)" strokeWidth="2" />
    <line x1="22" y1="15" x2="33" y2="26" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
  </svg>
);

const hizmetlerListesi = [
  { ad: 'Modern Saç Kesimi', metin: 'Yüz hattı ve saç yapısına özel kuru ve ıslak makas kesimi, yıkama ve fön.', ek: '350 ₺' },
  { ad: 'Sakal Tasarımı & Sıcak Havlu', metin: 'Sakal hattı belirleme, yumuşatıcı sıcak havlu kompresi ve ustura tıraşı.', ek: '250 ₺' },
  { ad: 'Saç & Sakal Komple Bakım', metin: 'Saç kesimi, ustura sakal düzeltme, saç yıkama ve ferahlatıcı losyon.', ek: '550 ₺' },
  { ad: 'Cilt Bakımı & Kil Maskesi', metin: 'Buhar uygulaması, gözenek temizleyici kil maskesi ve canlandırıcı yüz masajı.', ek: '200 ₺' },
  { ad: 'Saç Boyama & Beyaz Kapatma', metin: 'Saçın doğal tonunu koruyan profesyonel renklendirme ve bakım uygulaması.', ek: '450 ₺' },
  { ad: 'Çocuk Saç Kesimi', metin: 'Küçük misafirlerimizin rahatlığı için özenli, sabırlı ve sakin bir kesim.', ek: '200 ₺' },
];

const calismaSaatleri = [
  ['Pazartesi – Cumartesi', '09:00 – 20:00'],
  ['Pazar', '10:00 – 18:00'],
];

const sorularListesi = [
  [
    'Randevu almak zorunlu mu?',
    'Zorunlu değildir; ancak bekleme süresi yaşamamanız ve size özel vakit ayırabilmemiz için önceden randevu oluşturmanızı tavsiye ederiz. Koltuk müsaitliğine göre kapıdan gelen misafirlerimizi de memnuniyetle ağırlıyoruz.',
  ],
  [
    'Hangi ödeme yöntemlerini kabul ediyorsunuz?',
    'Nakit ödemenin yanı sıra tüm banka ve kredi kartlarıyla temassız ya da çipli ödeme yapabilirsiniz.',
  ],
  [
    'Kullanılan bakım ürünleri nelerdir?',
    'Saç ve cilt sağlığına uygun, dünya standartlarında berberlik ürünleri, özel sakal yağları ve arındırıcı tonikler kullanılmaktadır.',
  ],
  [
    'Randevumu nasıl iptal edebilir ya da erteleyebilirim?',
    'Planlarınız değiştiğinde bize randevu talep formu üzerinden ileterek ya da salonumuza haber vererek saatinizi kolayca güncelleyebilirsiniz.',
  ],
];

export default function App() {
  return (
    <div className="min-h-screen bg-zemin text-yazi">
      <UstMenu
        ad={ad}
        simge={simge}
        baglar={[
          ['#hizmetler', 'Hizmetler'],
          ['#galeri', 'Galeri'],
          ['#saatler', 'Çalışma Saatleri'],
          ['#sss', 'S.S.S.'],
          ['#randevu', 'Randevu'],
        ]}
        eylem={
          <Dugme tur="ana" kucuk href="#randevu" ikon={Calendar}>
            Randevu Al
          </Dugme>
        }
      />

      <main>
        <Acilis
          duzen="yan"
          baslik="Zanaatın ve Mahalle Kültürünün Buluştuğu Yer"
          metin="Geleneksel berberlik ustalığını modern kesim teknikleri ve sıcak havlu ritüeliyle buluşturuyoruz. Kendinize hak ettiğiniz vakti ayırın."
          eylem={
            <>
              <Dugme tur="ana" buyuk href="#randevu" ikon={Calendar}>
                Randevu Talep Et
              </Dugme>
              <Dugme tur="cerceve" buyuk href="#hizmetler">
                Hizmetler ve Fiyatlar
              </Dugme>
            </>
          }
          foto={FOTO[1]}
        />

        <Bolum
          id="hizmetler"
          zemin="yuzey"
          baslik="Hizmetlerimiz ve Örnek Fiyatlar"
          metin="* Belirtilen tüm tutarlar örnek fiyatlandırma niteliğindedir; talep edilen işleme göre değişiklik gösterebilir."
        >
          <Liste ogeler={hizmetlerListesi} />
        </Bolum>

        <Bolum
          id="galeri"
          zemin="duz"
          baslik="Dükkân Atmosferi"
          metin="Sıcak bir karşılama, ustalıkla bilenmiş usturalar ve sakin bir berber deneyimi."
        >
          <Galeri fotolar={FOTO} />
        </Bolum>

        <Bolum
          id="saatler"
          zemin="yuzey"
          baslik="Çalışma Saatlerimiz"
          metin="Haftanın yedi günü sizleri ağırlamaktan mutluluk duyuyoruz."
        >
          <div className="grid gap-8 md:grid-cols-2 items-stretch">
            <Kart className="min-w-0 p-5 sm:p-7 md:p-9 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-cizgi">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-vurgu-acik text-vurgu">
                      <Clock size={20} aria-hidden />
                    </span>
                    <h3 className="text-2xl font-semibold">Salon Programı</h3>
                  </div>
                  <Etiket tur="vurgu">Haftanın 7 Günü</Etiket>
                </div>

                <div className="space-y-4">
                  {calismaSaatleri.map(([gun, saat]) => (
                    <div key={gun} className="flex flex-wrap items-center justify-between gap-x-4 py-3 border-b border-cizgi/70 last:border-b-0">
                      <span className="font-medium text-lg">{gun}</span>
                      <span className="text-lg font-semibold tabular-nums text-vurgu">{saat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-8 text-sm text-yazi-2 pt-4 border-t border-cizgi/60">
                Resmî tatil ve bayram dönemlerindeki saat değişiklikleri için randevu formumuzdan güncel bilgi alabilirsiniz.
              </p>
            </Kart>

            <Kart className="min-w-0 p-5 sm:p-7 md:p-9 flex flex-col justify-between bg-yuzey-2/40 border-cizgi">
              <div>
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cizgi">
                  <span className="grid size-10 place-items-center rounded-full bg-vurgu-acik text-vurgu">
                    <Scissors size={20} aria-hidden />
                  </span>
                  <h3 className="text-2xl font-semibold">Ziyaret & Sıra Bilgisi</h3>
                </div>

                <div className="space-y-4 text-yazi-2 text-[0.98rem] leading-relaxed">
                  <p>
                    Koltuk sırası beklemek istemeyen misafirlerimizin randevu almasını öneririz. Randevulu misafirlerimize ayrılan saat diliminde öncelik sağlanır.
                  </p>
                  <p>
                    Randevusuz ziyaretlerde ise salonun o anki müsaitlik durumuna göre en kısa sürede ağırlama yapılmaktadır.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-cizgi/60">
                <Dugme tur="ana" href="#randevu" ikon={Calendar} className="w-full sm:w-auto">
                  Randevu Saatini Belirle
                </Dugme>
              </div>
            </Kart>
          </div>
        </Bolum>

        <Bolum
          id="sss"
          zemin="duz"
          baslik="Sık Sorulan Sorular"
          metin="Ziyaretiniz öncesinde aklınıza takılabilecek konuları derledik."
        >
          <Sorular ogeler={sorularListesi} />
        </Bolum>

        <Bolum
          id="randevu"
          zemin="yuzey"
          baslik="Randevu Talep Formu"
          metin="Size en uygun gün ve saat aralığını iletin, koltuğunuzu ayıralım."
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] items-start">
            <Kart className="min-w-0 p-5 sm:p-7 md:p-9 bg-yuzey-2/30">
              <div className="mb-4">
                <Etiket tur="vurgu">Kişisel Berber Deneyimi</Etiket>
              </div>
              <h3 className="text-3xl font-semibold mb-4">Özenli Hizmet, Sakin Zaman</h3>
              <p className="text-yazi-2 text-lg mb-8 leading-relaxed">
                Klasik ustura tıraşından modern saç kesimine kadar ihtiyacınız olan tüm bakım hizmetleri için randevu talebinizi hemen iletebilirsiniz.
              </p>

              <div className="space-y-4 text-yazi-2">
                <div className="flex items-start gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-vurgu-acik text-vurgu shrink-0 mt-0.5">
                    <ShieldCheck size={18} aria-hidden />
                  </span>
                  <span>Her işlem öncesi dezenfekte edilen profesyonel ekipmanlar</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-vurgu-acik text-vurgu shrink-0 mt-0.5">
                    <Sparkles size={18} aria-hidden />
                  </span>
                  <span>Kişinin saç yapısına ve yüz çizgisine özel kesim danışmanlığı</span>
                </div>
                <div className="flex items-start gap-3">
                  <span className="grid size-8 place-items-center rounded-full bg-vurgu-acik text-vurgu shrink-0 mt-0.5">
                    <Clock size={18} aria-hidden />
                  </span>
                  <span>Randevu saatine sadık, zamanınıza saygılı servis anlayışı</span>
                </div>
              </div>
            </Kart>

            <Kart className="p-6 md:p-8">
              <ContactForm />
            </Kart>
          </div>
        </Bolum>
      </main>

      <AltBilgi ad={ad}>
        <span className="text-sm">Bu bir deneme sitesidir. Gerçek kişi, kurum veya adres bilgisi içermez.</span>
        <a href="#ust" className="text-sm font-medium hover:text-yazi transition-colors">
          Başa Dön ↑
        </a>
      </AltBilgi>
    </div>
  );
}
