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

export type BlogSection = { heading: string; text: string };

export type BlogPost = {
  slug: string;
  tag: string;
  title: string;
  text: string;
  sections: BlogSection[];
  source?: string;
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
          text: "Bir termos markası düşün. Müşterinin merak ettiği ilk şeylerden biri, termosun çantada akıtıp akıtmadığı. Ürün sayfasında kapasite, kapak tipi ve bakım bilgilerini verirsin. Creator ise bir videoda kapağı kapatıp termosu ters çevirerek ürünün kullanımını gösterebilir. İzleyici videodaki ürün bağlantısından ayrıntılara ulaşır.",
        },
        {
          heading: "Creator’a nasıl bir brief verilir?",
          text: "Önce tek bir müşteri sorusu seç. Creator’a ürünün doğrulanmış özelliklerini, hangi ürün bağlantısını kullanacağını ve çekimden beklediğin gösterimi ilet. Deneyimini kendi sözcükleriyle anlatmasına alan bırak. Numuneyi göndermeden önce içerik tarihi, komisyon ve içeriğin reklamda kullanım koşulları üzerinde anlaş.",
        },
        {
          heading: "İlk kampanyada neye bakılır?",
          text: "Videoyu kaç kişinin izlediğiyle başla, ardından kaç kişinin ürünü açtığına ve kaç siparişin gerçekleştiğine bak. İzlenme yüksek, ürün tıklaması düşükse videoda ürünün ne zaman ve nasıl gösterildiğini incele. Tıklama geliyor ama sipariş gelmiyorsa fiyat, kargo ve ürün sayfasındaki açıklamalar ayrı ayrı değerlendirilebilir.",
        },
      ],
      source: "TikTok Shop — Satıcı merkezi",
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
          text: "Bir ürünü seçerken kendine şu soruyu sor: Takipçim bunu görse ilk olarak neyi merak eder? Termos için cevap sızdırmazlık olabilir. Bu sana hem videonun ilk cümlesini hem de kamerada göstereceğin denemeyi verir. Numune sunulan ürünlerde markadan denemek için numune isteyebilirsin.",
        },
        {
          heading: "Ürün bağlantısını kontrol et",
          text: "Çektiğin ürünün modeli, hacmi ve rengi ile bağladığın ürünün eşleşmesine dikkat et. Videoda kullandığın modeli açıkça söyle. İş birliğini izleyicinin anlayacağı şekilde belirt ve yalnızca kendi deneyiminle veya ürün bilgisiyle destekleyebildiğin özellikleri anlat.",
        },
        {
          heading: "Komisyon hangi aşamada oluşur?",
          text: "İzleyici ürün bağlantısından uygun bir satın alma yaptığında kampanya koşullarına göre komisyon kazanabilirsin. Videonun izlenmesi tek başına affiliate komisyonu oluşturmaz. Bir kampanyayı kabul etmeden önce ürün için tanımlanan oranı ve geçerli koşulları incele. Katılım şartlarını da hesabının bağlı olduğu pazar için kontrol et.",
        },
      ],
      source: "TikTok Shop — Creator programı",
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
          text: "“Bu termosu dizüstü bilgisayarımla aynı çantaya koyar mıydım?” gibi somut bir soruyla aç. Kameranın kapağı ve tezgâhı birlikte gördüğünden emin ol. Ürünün hacmini söyle ve izleyicinin hangi modelin gösterildiğini anlayabilmesi için ürün bağlantısını kontrol et.",
        },
        {
          heading: "Denemeyi görünür kıl",
          text: "Termosu kapatıp kuru bir peçetenin üzerinde ters çevir. Kamerayı aceleyle uzaklaştırmadan sonucu göster. Canlı yayının avantajı burada ortaya çıkar: Bir izleyici kapağın tek elle açılıp açılmadığını sorarsa aynı üründe hemen deneyebilirsin.",
        },
        {
          heading: "Yayına sonradan gelenleri dahil et",
          text: "Yeni katılanlar ilk denemeyi kaçırabilir. Ara sıra ürünü ve denediğin özelliği tek cümlede hatırlat. Yayından sonra tekrarlanan soruları not et. Bunlar bir sonraki kısa video için konu, marka için de ürün sayfasına eklenebilecek açıklamalardır.",
        },
      ],
      source: "TikTok Shop — LIVE Shopping",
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
  left: "tiktokshopbasvuru.com · Bağımsız ajans başvuru taslağı",
  right: "TikTok kaynakları",
};
