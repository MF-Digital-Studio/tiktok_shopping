// Aydınlatma metni içeriği. Hukukçu onayından geçmeden "nihai" sayılmamalı.
// Adres müşterinin isteğiyle bilerek yazılmıyor; iletişim için yalnızca e-posta var.

export const controller = {
  name: "iMediaff Dijital Medya Ajansı LTD. ŞTİ.",
  contactEmail: "tiktok@imediaff.com",
};

// TODO: müşteriyle netleştir. "Süresiz" saklama KVKK m.4'e aykırıdır.
import { GA_ID } from "@/lib/analytics";

export const retention = "başvuru tarihinden itibaren 2 yıl";

export type LegalSection = { heading: string; paragraphs?: string[]; items?: string[] };

export const notice: { title: string; intro: string; sections: LegalSection[] } = {
  title: "Gizlilik ve aydınlatma metni",
  intro:
    "Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu’nun (KVKK) 10. maddesi uyarınca, başvuru formunu doldururken kişisel verilerinin nasıl işlendiğini açıklar.",
  sections: [
    {
      heading: "Veri sorumlusu",
      paragraphs: [
        `Kişisel verilerin sorumlusu ${controller.name}’dir.`,
      ],
    },
    {
      heading: "Hangi verilerini işliyoruz?",
      items: [
        "Ad soyad ve e-posta adresin; creator başvurusunda ayrıca telefon numaran ve istersen cinsiyetin ile doğum tarihin.",
        "Formda verdiğin bilgiler: ürün veya içerik kategorileri; marka başvurusunda marka adı ve istersen web sitesi veya mağaza linki.",
        "Creator başvurusunda TikTok kullanıcı adın ve takipçi sayın; istersen Instagram ve YouTube hesapların, bağlı olduğun ajans, adres bilgilerin, beden ölçülerin (boy, kilo, ayakkabı ve kıyafet bedeni) ve içerik başına ücretlerin.",
        "Mesaj alanına kendi isteğinle yazdıkların. Sağlık, inanç gibi özel nitelikli bilgilerini buraya yazmamanı rica ederiz.",
        "Siteyi barındıran sunucuların teknik kayıtları (IP adresi, tarih ve saat, tarayıcı bilgisi).",
      ],
    },
    {
      heading: "Neden ve hangi hukuki sebeple işliyoruz?",
      paragraphs: [
        "Verilerini yalnızca başvurunu değerlendirmek ve seninle bu başvuru hakkında iletişime geçmek için işliyoruz. Pazarlama veya bülten amacıyla kullanmıyoruz.",
        "Adres ve beden bilgilerini ürün veya kıyafet gönderimi olan iş birliklerini planlamak, ücret bilgilerini sana uygun iş birliklerini belirlemek için kullanıyoruz. Bu alanlar isteğe bağlıdır, boş bırakman başvurunu engellemez.",
        "Hukuki sebep: talebin üzerine bir iş birliği sözleşmesi kurulması için işlemenin gerekli olması (KVKK m.5/2-c) ve başvuruları yönetmekteki meşru menfaatimiz (KVKK m.5/2-f).",
      ],
    },
    {
      heading: "Verileri nasıl topluyoruz?",
      paragraphs: [
        "Bu sitedeki başvuru formu aracılığıyla, otomatik yolla topluyoruz.",
      ],
    },
    {
      heading: "Kimlere aktarıyoruz?",
      paragraphs: [
        "Verilerin yalnızca başvuruları değerlendiren ekibimiz tarafından görülür. Başvuruyu işlemek için aşağıdaki hizmet sağlayıcılar kullanılır; bunların sunucuları yurt dışındadır:",
      ],
      items: [
        "Vercel Inc. (ABD): siteyi barındırır ve formu alır.",
        "Resend / Amazon Web Services (ABD ve Japonya): başvurunun e-posta ile bize iletilmesini sağlar.",
        "Google (ABD): başvurunun ulaştığı e-posta kutusunu barındırır.",
      ],
    },
    {
      heading: "Ne kadar saklıyoruz?",
      paragraphs: [
        `Başvurunu ${retention} saklıyoruz; ardından siliyoruz veya anonim hâle getiriyoruz. Daha önce silinmesini talep edersen, yasal bir saklama zorunluluğu yoksa hemen siliyoruz.`,
      ],
    },
    {
      heading: "Çerezler ve üçüncü taraf içerikler",
      paragraphs: [
        ...(GA_ID
          ? [
              "Siteyi geliştirmek için, yalnızca onay verirsen Google Analytics (Google LLC, ABD) çerezleri kullanılır. Bu çerezler ziyaret sayısı, sayfa ve cihaz gibi bilgileri toplar; reklam amacıyla kullanılmaz. Onay vermezsen hiçbir analiz çerezi yüklenmez. Tercihini sayfa altındaki “Çerez tercihleri” bağlantısından istediğin zaman değiştirebilirsin.",
            ]
          : [
              "Bu site çerez kullanmaz, analiz veya reklam amaçlı hiçbir izleme aracı içermez.",
            ]),
        "Sayfadaki YouTube videolarının küçük resimleri Google sunucularından yüklenir; bu sırada IP adresin Google’a ulaşır. Bir videoyu oynatırsan YouTube’un oynatıcısı yüklenir ve Google’ın kendi koşulları geçerli olur.",
      ],
    },
    {
      heading: "Haklarının kullanımı",
      paragraphs: [
        "KVKK m.11 uyarınca şu haklara sahipsin:",
      ],
      items: [
        "Verilerinin işlenip işlenmediğini öğrenmek ve işlenmişse bilgi talep etmek.",
        "İşlenme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenmek.",
        "Yurt içinde veya yurt dışında aktarıldığı kişileri bilmek.",
        "Eksik veya yanlış işlenmişse düzeltilmesini istemek.",
        "Silinmesini veya yok edilmesini istemek.",
        "Düzeltme ve silme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini istemek.",
        "Otomatik sistemlerle analiz edilerek aleyhine bir sonuç çıkmasına itiraz etmek.",
        "Kanuna aykırı işleme nedeniyle zarara uğrarsan zararın giderilmesini talep etmek.",
      ],
    },
    {
      heading: "Başvuru yolu",
      paragraphs: [
        `Taleplerini ${controller.contactEmail} adresine e-postayla iletebilirsin. Talebini niteliğine göre en geç otuz gün içinde sonuçlandırırız. Türkiye dışından başvuru yapıyorsan, bulunduğun ülkenin veri koruma mevzuatındaki haklarını da aynı kanaldan kullanabilirsin.`,
      ],
    },
  ],
};
