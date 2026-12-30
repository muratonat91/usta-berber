# Usta Berber (PRJ-003)

Mod: static. Uygulama kodu `app/` klasöründedir; npm komutlarını orada çalıştır.

## Kurallar
- Kullanıcıya asla soru sorma. Eksik detaylarda en mantıklı tasarım ve mimari varsayımı yap.
- Sadece bu proje klasörü içinde çalış; üst dizinlere veya .env şifrelerine dokunma.
- docs/PLAN.md varsa önce onu oku; mimariyi ve dosya düzenini ona göre sürdür, değişirse güncelle.
- Kodu küçük dosyalara böl: her ekran, bileşen ve sunucu konusu (rota grubu) ayrı dosyada, dosya başına en çok yaklaşık 250 satır. Yalnızca işinle ilgili dosyaları oku.
- Arayüz seti hazırdır, yeniden yazma: `src/ui/index.jsx` (Dugme, Alan, Pencere, Menu, useBildir, Bos, Iskelet, Kart, Etiket, useYol, useVeri) ve `src/ui/bolum.jsx` (UstMenu, Acilis, Bolum, Liste, Anlatim, Adimlar, Galeri, Sorular, AltBilgi). İşe başlarken ikisini de oku. Simgeler yalnızca lucide-react.
- Renk ve yazı tipi temadan gelir: `src/index.css` içindeki seçili `temalar/*.css`. Sınıflar: bg-zemin, bg-yuzey, bg-yuzey-2, text-yazi-2, bg-vurgu, text-vurgu, bg-vurgu-acik, bg-ek, serit, font-baslik, rounded-ufak, rounded-genis, shadow-kart, shadow-ust. bg-slate-…, text-blue-… gibi hazır renkleri kullanma. İstekte renk verildiyse seçili tema dosyasındaki değişkenlerin değerlerini değiştir, @import yazı tipi satırlarını koru, yeni tema dosyası açma (yazı-zemin karşıtlığı en az 4,5:1).
- `src/fotolar.js` doluysa fotoğrafları kullan (ilk ekranda ve bölümlerde); dış adresten görsel çağırma, boş gri kutu koyma. Marka simgesi `public/simge.svg`: konuya göre yeniden çiz.
- SABLON-ORNEGI yazan dosyalar yalnızca örnektir: içeriğini isteğe göre baştan yaz, sonra o satırı sil. Duran örnek ve hiçbir yerden çağrılmayan ekran varsa iş "tamamlandı" sayılmaz.
- Bitirmeden önce `cd app && npm run build` komutunun hatasız çalıştığından emin ol.
- Gereksiz paket yükleme; minimum token ve temiz modüler kod yaz.
- Vite `base: './'` ayarını koru. Varlık adreslerini göreli yaz (başında / yok); site hem kök domainde hem /preview/<slug>/ altında çalışır. Sayfa yönlendirmesi gerekirse hash (#/) kullan.
- localStorage ve cookie önizlemede kapalı olabilir; erişimi try/catch ile sar ve belleğe düş.
- Git commit atma; fabrika kendisi atar.
- İletişim/teklif formları için harici SMTP kurma; formu tam olarak `/api/lead` adresine (başında / ile) JSON POST et, hazır ContactForm.jsx içindeki gönderim kodunu koru (project_code: import.meta.env.VITE_PROJECT_CODE).
- Bu proje statiktir: sunucu kodu ekleme, çıktı `app/dist` klasörüdür.
- `src/main.jsx` içindeki ziyaret sayacını koru.
- İstekte verilmeyen hiçbir somut bilgiyi yazma: adres, telefon, kuruluş yılı, deneyim süresi, müşteri sayısı, puan, müşteri yorumu, çalışan/uzman adı, süre veya sonuç garantisi. İstek ekip, yorum ya da başarı hikayesi bölümü istese bile gerçek bilgi verilmediyse o bölümü ekleme. "15+ yıl", "10k+ müşteri" gibi sayaçlar koyma; bilgi yoksa o bölümü hiç ekleme. Temsili/örnek diye de uydurma.
- Güvenlik başlıkları (CSP) açıktır: satır içi betik, dış adresten betik, eval, dangerouslySetInnerHTML ve innerHTML kullanma; koda gizli anahtar yazma. Yayından önce otomatik denetlenir.
- Proje kökündeki `README.md` sitenin GitHub'daki tanıtımıdır. Yoksa yaz, yaptığın değişiklik onu eskittiyse güncelle: `# Ad`, siteyi anlatan tek cümle, `![Ana sayfa](ekran.png)` (resmi fabrika koyar), "Neler var" maddeleri, klasörler ve çalıştırma. Sade Türkçe yaz; şifre, anahtar ve e-posta yazma.
