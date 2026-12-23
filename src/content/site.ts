// Ekran görüntülerinden alınan içerik. Yanıt ve yazı metinleri geçici (taslak) olarak işaretli.

export const brand = "TikTok Shop Ajans";

export const hero = {
  titleStart: "TikTok Shop’a",
  titleEnd: "nasıl katılmak istersin?",
  text: "Markanla satış yapmak veya içeriklerinden komisyon kazanmak için sana uygun yolu seç.",
  brandCta: "Markayım",
  creatorCta: "Creator’ım",
};

export type RoleKey = "brand" | "creator";

export type RoleContent = {
  key: RoleKey;
  tab: string;
  eyebrow: string;
  title: string;
  text: string;
  phone: {
    label: string;
    steps: { scene: string; captionLabel: string; captionText: string }[];
    note: string;
  };
  cards: { title: string; text: string }[];
  video: {
    heading: string;
    text: string;
    title: string;
    channel: string;
    youtubeId?: string;
  };
  cta: string;
};

export const roles: RoleContent[] = [
  {
    key: "brand",
    tab: "Markalar için",
    eyebrow: "Markalar için",
    title: "TikTok Shop nedir?",
    text: "TikTok Shop, desteklenen pazarlarda ürünlerini doğrudan TikTok içinde satabileceğin bir mağaza. İzleyici, bir videoda veya canlı yayında gördüğü ürüne dokunup siparişini uygulamada tamamlayabilir.",
    phone: {
      label: "TikTok Shop / Marka",
      steps: [
        { scene: "Raftan ekrana", captionLabel: "Ürün kataloğu", captionText: "Termosunu TikTok Shop mağazana ekle. Ürününü artık videolarda gösterebilirsin." },
        { scene: "Doğru eşleşme", captionLabel: "Numune gönderimi", captionText: "Kamp veya kahve içerikleri üreten bir creator ile anlaş, denemesi için numune gönder." },
        { scene: "Ürün iş başında", captionLabel: "Ürün bağlantılı video", captionText: "Creator termosu çantasına koyup dener. İzleyici ürünü videodaki bağlantıdan açar." },
        { scene: "İlk sipariş", captionLabel: "Komisyon", captionText: "Uygun satış gerçekleştiğinde creator kampanya koşullarına göre komisyon kazanır." },
      ],
      note: "Termos örneği · Marka için TikTok Shop · 24 saniye",
    },
    cards: [
      {
        title: "Ürününü satışa aç",
        text: "Hedef pazarın koşullarına uygunsan Seller Center’da mağazanı açar, ürünlerini listeler ve siparişlerini yönetirsin.",
      },
      {
        title: "Creator’larla çalış",
        text: "Örneğin bir kahve markasıysan, bir creator ürününle soğuk kahve tarifi çekip videoya ürün bağlantısını ekleyebilir. Bu bağlantıdan gelen uygun satışlar için creator’a komisyon ödersin.",
      },
    ],
    video: {
      heading: "Bir markanın TikTok Shop deneyimi",
      text: "Printify röportajında Ryan Schrater, giyim mağazasında kısa ürün videoları ve affiliate iş birliklerini nasıl kullandığını anlatıyor. İngilizce.",
      title: "I Quit My 9-to-5 and Hit $500K on TikTok Shop",
      channel: "Printify",
      youtubeId: "a9L_WA1qnIo",
    },
    cta: "Marka olarak başvur",
  },
  {
    key: "creator",
    tab: "Creator’lar için",
    eyebrow: "Creator’lar için",
    title: "TikTok Shop nedir?",
    text: "TikTok Shop, desteklenen pazarlarda başka markaların ürünlerini içeriklerinde tanıtarak komisyon kazanabileceğin bir alışveriş kanalı. Kendi ürününü üretmen gerekmez.",
    phone: {
      label: "TikTok Shop / Creator",
      steps: [
        { scene: "Çantamdan çıkan", captionLabel: "Bir creator’ın gözünden", captionText: "Her sabah kahvemi bu termosa koyuyorum. Peki bu ürünü videoda nasıl tanıtırım?" },
        { scene: "Ürünü dene", captionLabel: "Ürün denemesi", captionText: "Kitlene uygun termosu seç. Numune varsa markadan iste ve ürünü kendin dene." },
        { scene: "Kayda gir", captionLabel: "Ürün bağlantılı video", captionText: "Kapağı kapatıp termosu ters çevir. Deneyimini göster, ürünü videoya bağla." },
        { scene: "Videodan satışa", captionLabel: "Komisyon", captionText: "Bir izleyici bağlantından uygun bir alışveriş yaparsa bu satıştan komisyon kazanabilirsin." },
      ],
      note: "Termos örneği · Creator için TikTok Shop · 24 saniye",
    },
    cards: [
      {
        title: "Kitlene uygun bir ürün seç",
        text: "Örneğin cilt bakımı içerikleri üretiyorsan tanıtmak istediğin bir nemlendirici seçebilirsin. Numune sunulan ürünlerde denemek için markaya talep gönderebilirsin.",
      },
      {
        title: "Deneyimini satışa bağla",
        text: "Ürünün dokusunu bir videoda göster veya LIVE yayınında soruları yanıtla. İzleyici eklediğin ürün bağlantısından uygun bir alışveriş yaptığında komisyon kazanabilirsin.",
      },
    ],
    video: {
      heading: "Bir creator’ın affiliate videosu",
      text: "Brands Meet Creators röportajında Ashley, ürün seçimini ve satış getiren videosunu örnek üzerinden anlatıyor. İngilizce.",
      title: "She made $13k in her first 2 weeks with TikTok Shop Affiliate",
      channel: "Brands Meet Creators",
      youtubeId: "Pc-O4eyN7yY",
    },
    cta: "Creator olarak başvur",
  },
];

/** `text` içinde [etiket](/yol) yazımı site içi bağlantı olur. */
export type BlogSection = { heading: string; text: string };

export type BlogPost = {
  slug: string;
  tag: string;
  title: string;
  text: string;
  sections: BlogSection[];
  source: { label: string; url: string };
  /** YYYY-AA-GG */
  published: string;
  updated: string;
  cta: { label: string; type: RoleKey };
};

export const blog = {
  title: "TikTok Shop Blog",
  all: "Tüm rehberler",
  posts: [
    {
      slug: "markalar-icin-tiktok-shop-nasil-calisir",
      tag: "Marka rehberi",
      title: "Markalar için TikTok Shop nasıl çalışır?",
      text: "Mağaza, ürün sayfası ve creator iş birliğinin aynı satış sürecinde nasıl birleştiğini bir termos örneğiyle incele.",
      sections: [
        {
          heading: "Mağazadan videoya",
          text: "Bir termos markası düşün. Müşterinin merak ettiği ilk şeylerden biri, termosun çantada akıtıp akıtmadığı. Ürün sayfasında kapasite, kapak tipi ve bakım bilgilerini verirsin. Creator ise bir videoda kapağı kapatıp termosu ters çevirerek ürünün kullanımını gösterebilir. İzleyici videodaki ürün bağlantısından ayrıntılara ulaşır. Aynı deneme [canlı yayında](/blog/live-shopping-yayini-nasil-planlanir) da yapılabilir.",
        },
        {
          heading: "Creator’a nasıl bir brief verilir?",
          text: "Önce tek bir müşteri sorusu seç. Creator’a ürünün doğrulanmış özelliklerini, hangi ürün bağlantısını kullanacağını ve çekimden beklediğin gösterimi ilet. Deneyimini kendi sözcükleriyle anlatmasına alan bırak. Numuneyi göndermeden önce içerik tarihi, komisyon ve içeriğin reklamda kullanım koşulları üzerinde anlaş.",
        },
        {
          heading: "İlk kampanyada neye bakılır?",
          text: "Videoyu kaç kişinin izlediğiyle başla, ardından kaç kişinin ürünü açtığına ve kaç siparişin gerçekleştiğine bak. İzlenme yüksek, ürün tıklaması düşükse videoda ürünün ne zaman ve nasıl gösterildiğini incele. Tıklama geliyor ama sipariş gelmiyorsa fiyat, kargo ve ürün sayfasındaki açıklamalar ayrı ayrı değerlendirilebilir.",
        },
        {
          heading: "Başlamadan önce neleri hazırla?",
          text: "Creator videosu ilgi çekse bile ürün sayfası zayıfsa sipariş gelmez. Hedef pazarında TikTok Shop’un sunulup sunulmadığını kontrol et. Ürün başlığı, görseller, ölçü ve kapasite gibi bilgiler eksiksiz olsun. Stok, kargo süresi ve iade koşulları açık yazsın. Creator’ın anlatacağı her şey sayfadaki bilgilerle uyumlu olmalı.",
        },
        {
          heading: "Hangi ürünler creator iş birliğine uygun?",
          text: "Kullanımı kamerada gösterilebilen ürünler iş birliğinde daha rahat anlatılır: bir deneme, bir karşılaştırma ya da önce-sonra gibi. Termosta kapağın sızdırmazlığını göstermek buna örnektir. Tek cümleyle anlatılamayan ya da yalnızca etiketten anlaşılan ürünlerde önce neyin gösterilebileceğini düşün, sonra creator’la konuş. Creator’ın videoyu nasıl hazırladığını [affiliate rehberinde](/blog/tiktok-shop-affiliate-ile-komisyon-kazanmak) okuyabilirsin.",
        },
      ],
      source: {
        label: "TikTok Shop, creator’larla hedefli iş birliği",
        url: "https://ads.tiktok.com/resources/help/article/about-target-collaborations-in-seller-center?lang=en",
      },
      published: "2026-12-22",
      updated: "2026-12-23",
      cta: { label: "Marka başvurusunu incele", type: "brand" },
    },
    {
      slug: "tiktok-shop-affiliate-ile-komisyon-kazanmak",
      tag: "Creator rehberi",
      title: "TikTok Shop affiliate ile nasıl komisyon kazanılır?",
      text: "Ürün seçiminden alışveriş bağlantısına kadar bir creator’ın ilk affiliate videosunu nasıl planlayabileceğini öğren.",
      sections: [
        {
          heading: "Kitlenin sorusuyla başla",
          text: "Bir ürünü seçerken kendine şu soruyu sor: Takipçim bunu görse ilk olarak neyi merak eder? Bir cilt serumu için cevap dokusu olabilir: Yapış yapış kalıyor mu, ne kadar sürede emiliyor? Bu sana hem videonun ilk cümlesini hem de kamerada göstereceğin denemeyi verir. Numune sunulan ürünlerde markadan denemek için numune isteyebilirsin.",
        },
        {
          heading: "Ürün bağlantısını kontrol et",
          text: "Çektiğin ürünün adı, hacmi ve çeşidi ile bağladığın ürünün eşleşmesine dikkat et. Aynı serinin iki serumu birbirine çok benzeyebilir, videoda hangisini kullandığını açıkça söyle. İş birliğini izleyicinin anlayacağı şekilde belirt ve yalnızca kendi deneyiminle veya ürün bilgisiyle destekleyebildiğin özellikleri anlat. Markanın sana ne iletmesi gerektiğini [marka rehberinde](/blog/markalar-icin-tiktok-shop-nasil-calisir) bulabilirsin.",
        },
        {
          heading: "Komisyon hangi aşamada oluşur?",
          text: "İzleyici ürün bağlantısından uygun bir satın alma yaptığında kampanya koşullarına göre komisyon kazanabilirsin. Videonun izlenmesi tek başına affiliate komisyonu oluşturmaz. Bir kampanyayı kabul etmeden önce ürün için tanımlanan oranı ve geçerli koşulları incele. Katılım şartlarını da hesabının bağlı olduğu pazar için kontrol et.",
        },
        {
          heading: "İlk videoyu nasıl kurarsın?",
          text: "Tek ürün, tek mesaj. Videoyu izleyicinin sorusuyla aç, ürünü hemen kamerada göster ve denemeyi uzatmadan sonuca git. Ürün bağlantısının nerede olduğunu videoda kısaca belirt. Üç ürünü bir videoya doldurmak yerine her biri için ayrı, kısa bir video çekmek hem izleyicinin işini hem de senin sonuçları okumanı kolaylaştırır. Ürünü canlı göstermek istersen [LIVE Shopping rehberine](/blog/live-shopping-yayini-nasil-planlanir) göz at.",
        },
        {
          heading: "Sık yapılan hatalar",
          text: "Ürünü denemeden “lekeleri kesin geçirir” gibi kesin ifadeler kullanmak, markanın vermediği garantileri anlatmak, iş birliğini belirtmemek ve videoda gösterilenden farklı bir ürünü bağlamak en sık yapılan hatalardır. Bunlar hem izleyicinin güvenini hem de iş birliğinin devamını zedeler.",
        },
      ],
      source: {
        label: "TikTok Shop, creator uygunluk koşulları (ABD)",
        url: "https://seller-us.tiktok.com/university/essay?knowledge_id=6939143037667118&lang=en",
      },
      published: "2026-12-22",
      updated: "2026-12-23",
      cta: { label: "Creator başvurusunu incele", type: "creator" },
    },
    {
      slug: "live-shopping-yayini-nasil-planlanir",
      tag: "Canlı satış rehberi",
      title: "LIVE Shopping yayını nasıl planlanır?",
      text: "Tek bir ürünle canlı satış yayını hazırlamak için açılış, ürün denemesi ve soru-cevap akışı.",
      sections: [
        {
          heading: "Açılışta bir soru seç",
          text: "“Bu el doğrayıcısı bir soğanı kaç çekişte doğrar?” gibi somut bir soruyla aç. Kameranın hazneyi ve tezgâhı birlikte gördüğünden emin ol. Ürünün hacmini söyle ve izleyicinin hangi modelin gösterildiğini anlayabilmesi için ürün bağlantısını kontrol et.",
        },
        {
          heading: "Denemeyi görünür kıl",
          text: "Soğanı hazneye koy, kapağı kapat ve çekişleri yüksek sesle say. Sonra kapağı aç ve kamerayı aceleyle uzaklaştırmadan sonucu göster. Canlı yayının avantajı burada ortaya çıkar: Bir izleyici havucu da doğrayıp doğramadığını sorarsa aynı üründe hemen deneyebilirsin.",
        },
        {
          heading: "Yayına sonradan gelenleri dahil et",
          text: "Yeni katılanlar ilk denemeyi kaçırabilir. Ara sıra ürünü ve denediğin özelliği tek cümlede hatırlat. Yayından sonra tekrarlanan soruları not et. Bunlar bir sonraki kısa video için konu, marka için de [ürün sayfasına](/blog/markalar-icin-tiktok-shop-nasil-calisir) eklenebilecek açıklamalardır.",
        },
        {
          heading: "Yayından önce hazırlık",
          text: "Ürünü ve yedeğini yanına al, ürün bağlantısını ve fiyat bilgisini kontrol et. Işığı ve sesi kısa bir deneme kaydıyla dene. İzleyicilerin en çok soracağı üç soruyu önceden yaz ve her biri için bir cümlelik cevap hazırla. Böylece yayında soru gelince akışı bozmadan cevap verirsin.",
        },
        {
          heading: "Yayın akışı için bir iskelet",
          text: "Açılışta konuyu ve ürünü tanıt. Sonra denemeyi yap ve sonucu göster. Ardından izleyicilerin sorularını yanıtla. Yayını kapatırken ürünü ve nereden ulaşılacağını bir kez daha hatırlat. Süreleri ürününe göre ayarla. Önemli olan her bölümün tek bir amacı olması. Yayından gelen satışlarda komisyonun nasıl oluştuğunu [affiliate rehberinde](/blog/tiktok-shop-affiliate-ile-komisyon-kazanmak) anlattık.",
        },
      ],
      source: {
        label: "TikTok Shop, LIVE yayınlarına başlangıç rehberi",
        url: "https://seller.tiktok.com/uk/blog/what-are-tiktok-shop-lives-a-beginner-s-guide-to-understanding-tiktok-shop-live/10023261",
      },
      published: "2026-12-22",
      updated: "2026-12-23",
      cta: { label: "Creator başvurusunu incele", type: "creator" },
    },
  ] satisfies BlogPost[],
};

export const faq = {
  title: "Sık sorulanlar",
  items: [
    {
      q: "Affiliate modeli nasıl çalışır?",
      a: "Creator, ürün bağlantısı içeren video veya canlı yayın üzerinden gerçekleşen uygun satışlardan komisyon kazanabilir. Oran ve koşullar ürüne ve kampanyaya göre değişir.",
    },
    {
      q: "TikTok Shop Türkiye’de kullanılabiliyor mu?",
      a: "Aralık 2026 itibarıyla Türkiye, TikTok Shop’un satıcı kaydı açtığı ülkeler arasında yer almıyor. Mağaza, desteklenen pazarlarda ve o pazarın koşullarına göre açılıyor. Liste zamanla değişebilir, güncel durumu TikTok Shop’un kendi satıcı sayfasından kontrol edebilirsin.",
    },
    {
      q: "Affiliate creator olmak için kaç takipçi gerekir?",
      a: "Sınır pazara göre değişir. TikTok Shop’un ABD kurallarında affiliate creator için en az 1.000 takipçi isteniyor. Başvurmadan önce kendi pazarının güncel koşullarına bak.",
    },
    {
      q: "Türkiye veya MENA’dan başvurabilir miyim?",
      a: "İlgi formunda bulunduğun ülkeyi paylaşabilirsin. TikTok Shop’a katılım ve uygulama içi satış imkânı hedef pazara ve platformun uygunluk koşullarına bağlıdır. Ajans başvurusu mağaza açılışı veya platform kabulü sağlamaz.",
    },
    {
      q: "LIVE Shopping’de creator ne yapar?",
      a: "Ürünü canlı yayında gösterir, izleyicilerin sorularını yanıtlar ve uygun pazarlarda alışveriş bağlantısını yayınla birlikte paylaşır.",
    },
  ],
};

export const footer = {
  title: ["Markan mı var,", "kitlen mi?"],
  brandCta: "Marka olarak başvur",
  creatorCta: "Creator olarak başvur",
  domain: "tiktokshopbasvuru.com",
  note: "Bağımsız bir ajans sitesidir, TikTok’un resmî sitesi değildir.",
};
