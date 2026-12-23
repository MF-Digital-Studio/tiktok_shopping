// Başvuru formlarının alanları ve metinleri. Sunucu eylemi de aynı tanımı doğrulamada kullanır.

export type FormType = "brand" | "creator";

export type FieldDef = {
  name: string;
  label: string;
  /** `number`: yalnızca rakam (binlik ayırıcı serbest); telefonda sayı klavyesi açar. */
  type: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select" | "multi";
  /** `select` ve `multi` için. Sunucu da bu listeyle doğrular. */
  options?: string[];
  /** Boş bırakılabilir; zorunlu alanlar etikette * ile gösterilir. */
  optional?: boolean;
  /** Yan yana iki sütunda durur. */
  half?: boolean;
  inputMode?: "url";
  placeholder?: string;
  autoComplete?: string;
  autoCapitalize?: "none" | "words";
  maxLength: number;
};

export type FormSection = {
  title?: string;
  note?: string;
  /** Kısa alanlar: mobilde de iki sütun. */
  compact?: boolean;
  fields: FieldDef[];
};

/** `multi` alanında seçimler bununla birleştirilir (kategori adlarında virgül var). */
export const MULTI_SEPARATOR = " • ";

type FormDef = {
  title: string;
  intro: string;
  subject: string;
  sections: FormSection[];
  /** Kapsamlı veri toplanan formda aydınlatma metninin okunduğu işaretlenir. */
  requireNotice?: boolean;
};

const email: FieldDef = {
  name: "email",
  label: "E-posta",
  type: "email",
  autoComplete: "email",
  autoCapitalize: "none",
  maxLength: 254,
};

const message: FieldDef = {
  name: "message",
  label: "Mesajın",
  type: "textarea",
  placeholder: "Eklemek istediğin bir şey varsa yaz.",
  optional: true,
  maxLength: 2000,
};

const categories = [
  "Lifestyle",
  "Güzellik & Kişisel Bakım",
  "Moda",
  "Yemek & Gastronomi",
  "Ev & Yaşam",
  "Anne, Çocuk & Aile",
  "Spor & Fitness",
  "Futbol",
  "Teknoloji",
  "Gaming",
  "Mizah & Eğlence",
  "Seyahat",
  "Sağlık & Beslenme",
  "Eğitim",
  "Evcil Hayvanlar",
  "Finans & Yatırım",
  "Otomotiv",
  "Müzik",
  "Sinema, Sanat & Edebiyat",
  "Alışveriş & Fırsatlar",
  "Mimarlık & Dekorasyon",
  "Mekan & Keşif",
  "Psikoloji & Kişisel Gelişim",
  "İş Dünyası & Girişimcilik",
  "Sürdürülebilirlik & Çevre",
  "Hobi & DIY",
];

const cities = [
  "Adana",
  "Adıyaman",
  "Afyonkarahisar",
  "Ağrı",
  "Aksaray",
  "Amasya",
  "Ankara",
  "Antalya",
  "Ardahan",
  "Artvin",
  "Aydın",
  "Balıkesir",
  "Bartın",
  "Batman",
  "Bayburt",
  "Bilecik",
  "Bingöl",
  "Bitlis",
  "Bolu",
  "Burdur",
  "Bursa",
  "Çanakkale",
  "Çankırı",
  "Çorum",
  "Denizli",
  "Diyarbakır",
  "Düzce",
  "Edirne",
  "Elazığ",
  "Erzincan",
  "Erzurum",
  "Eskişehir",
  "Gaziantep",
  "Giresun",
  "Gümüşhane",
  "Hakkari",
  "Hatay",
  "Iğdır",
  "Isparta",
  "İstanbul",
  "İzmir",
  "Kahramanmaraş",
  "Karabük",
  "Karaman",
  "Kars",
  "Kastamonu",
  "Kayseri",
  "Kırıkkale",
  "Kırklareli",
  "Kırşehir",
  "Kilis",
  "Kocaeli",
  "Konya",
  "Kütahya",
  "Malatya",
  "Manisa",
  "Mardin",
  "Mersin",
  "Muğla",
  "Muş",
  "Nevşehir",
  "Niğde",
  "Ordu",
  "Osmaniye",
  "Rize",
  "Sakarya",
  "Samsun",
  "Siirt",
  "Sinop",
  "Sivas",
  "Şanlıurfa",
  "Şırnak",
  "Tekirdağ",
  "Tokat",
  "Trabzon",
  "Tunceli",
  "Uşak",
  "Van",
  "Yalova",
  "Yozgat",
  "Zonguldak",
  "Türkiye dışı",
];

// Sosyal medya satırı: kullanıcı adı ve takipçi sayısı yan yana.
function social(
  key: string,
  platform: string,
  followers: string,
  optional: boolean,
  handle = "kullanıcı adı",
): FieldDef[] {
  return [
    {
      name: key,
      label: `${platform} ${handle}`,
      type: "text",
      autoCapitalize: "none",
      placeholder: handle === "kullanıcı adı" ? "@kullaniciadi" : "Kanal adı",
      optional,
      half: true,
      maxLength: 120,
    },
    {
      name: `${key}Followers`,
      label: `${platform} ${followers}`,
      type: "number",
      placeholder: "Örn. 10000",
      optional,
      half: true,
      maxLength: 15,
    },
  ];
}

function price(name: string, label: string): FieldDef {
  return {
    name: `price${name}`,
    label: `${label} (₺)`,
    type: "number",
    placeholder: "0",
    optional: true,
    half: true,
    maxLength: 15,
  };
}

export const formDefs: Record<FormType, FormDef> = {
  brand: {
    title: "Marka başvurusu",
    intro: "Markanı kısaca anlat.",
    subject: "Yeni marka başvurusu",
    sections: [
      {
        fields: [
          {
            name: "name",
            label: "Ad soyad",
            type: "text",
            autoComplete: "name",
            autoCapitalize: "words",
            maxLength: 120,
          },
          email,
          {
            name: "brand",
            label: "Marka adı",
            type: "text",
            placeholder: "Markanın adı",
            autoComplete: "organization",
            maxLength: 120,
          },
          {
            name: "link",
            label: "Web sitesi / mağaza",
            type: "text",
            inputMode: "url",
            autoComplete: "url",
            autoCapitalize: "none",
            placeholder: "Örn. markan.com",
            optional: true,
            maxLength: 300,
          },
          {
            name: "category",
            label: "Ürün veya içerik kategorisi",
            type: "multi",
            options: categories,
            maxLength: 1000,
          },
          message,
        ],
      },
    ],
  },
  creator: {
    title: "Creator başvurusu",
    intro: "Kendini ve hesaplarını anlat.",
    subject: "Yeni creator başvurusu",
    requireNotice: true,
    sections: [
      {
        title: "Kişisel bilgiler",
        fields: [
          {
            name: "name",
            label: "Ad",
            type: "text",
            autoComplete: "given-name",
            autoCapitalize: "words",
            half: true,
            maxLength: 80,
          },
          {
            name: "surname",
            label: "Soyad",
            type: "text",
            autoComplete: "family-name",
            autoCapitalize: "words",
            half: true,
            maxLength: 80,
          },
          { ...email, half: true },
          {
            name: "phone",
            label: "Telefon",
            type: "tel",
            autoComplete: "tel",
            placeholder: "+90 5xx xxx xx xx",
            half: true,
            maxLength: 25,
          },
          {
            name: "gender",
            label: "Cinsiyet",
            type: "select",
            placeholder: "Seç",
            options: ["Kadın", "Erkek", "Belirtmek istemiyorum"],
            optional: true,
            half: true,
            maxLength: 40,
          },
          {
            name: "birthDate",
            label: "Doğum tarihi",
            type: "date",
            autoComplete: "bday",
            optional: true,
            half: true,
            maxLength: 10,
          },
        ],
      },
      {
        title: "Sosyal medya hesapların",
        note: "TikTok zorunlu, diğerlerini varsa doldur.",
        fields: [
          ...social("tiktok", "TikTok", "takipçi sayısı", false),
          ...social("instagram", "Instagram", "takipçi sayısı", true),
          ...social("youtube", "YouTube", "abone sayısı", true, "kanal adı"),
        ],
      },
      {
        title: "Kategori ve konum",
        note: "Ürettiğin içerik alanları ve yaşadığın yer.",
        fields: [
          {
            name: "category",
            label: "İçerik kategorisi",
            type: "multi",
            options: categories,
            maxLength: 1000,
          },
          {
            name: "city",
            label: "İl",
            type: "select",
            placeholder: "Seç",
            options: cities,
            optional: true,
            half: true,
            maxLength: 40,
          },
          {
            name: "district",
            label: "İlçe",
            type: "text",
            autoComplete: "address-level2",
            autoCapitalize: "words",
            placeholder: "Örn. Kadıköy",
            optional: true,
            half: true,
            maxLength: 80,
          },
          {
            name: "postalCode",
            label: "Posta kodu",
            type: "text",
            autoComplete: "postal-code",
            placeholder: "Örn. 34000",
            optional: true,
            half: true,
            maxLength: 12,
          },
          {
            name: "agency",
            label: "Bağlı olduğun ajans",
            type: "text",
            placeholder: "Varsa ajansın adı",
            optional: true,
            half: true,
            maxLength: 120,
          },
          {
            name: "address",
            label: "Açık adres",
            type: "textarea",
            autoComplete: "street-address",
            optional: true,
            maxLength: 500,
          },
        ],
      },
      {
        title: "Fiziksel bilgiler",
        note: "Kıyafet ve ürün gönderimi olan işler için.",
        compact: true,
        fields: [
          { name: "height", label: "Boy (cm)", type: "number", placeholder: "170", optional: true, half: true, maxLength: 5 },
          { name: "weight", label: "Kilo (kg)", type: "number", placeholder: "60", optional: true, half: true, maxLength: 5 },
          { name: "shoeSize", label: "Ayakkabı no", type: "number", placeholder: "38", optional: true, half: true, maxLength: 5 },
          {
            name: "clothingSize",
            label: "Kıyafet bedeni",
            type: "select",
            placeholder: "Seç",
            options: ["XS", "S", "M", "L", "XL", "XXL", "3XL ve üzeri"],
            optional: true,
            half: true,
            maxLength: 20,
          },
        ],
      },
      {
        title: "Fiyat listen",
        note: "İçerik başına ücretin. Bilmediklerini boş bırak.",
        compact: true,
        fields: [
          price("TikTok", "TikTok video"),
          price("IgStory", "Instagram Story"),
          price("IgReel", "Instagram Reel"),
          price("IgCollab", "Instagram Collab Reel"),
          price("IgPost", "Instagram Post"),
          price("YtShorts", "YouTube Shorts"),
          price("YtVideo", "YouTube uzun video"),
        ],
      },
      { title: "Mesajın", fields: [{ ...message, label: "Bize iletmek istediklerin" }] },
    ],
  },
};

export const formCopy = {
  submit: "Başvuruyu gönder",
  sending: "Gönderiliyor…",
  back: "Geri çevir",
  successTitle: "Alındı",
  successText: "Başvurun bize ulaştı. Sana e-postayla döneceğiz.",
  again: "Yeni başvuru",
  close: "Ana sayfaya dön",
  errorGeneric: "Gönderilemedi. Biraz sonra tekrar dene.",
  errorField: "Şu alanı kontrol et:",
  errorNotice: "Devam etmek için aydınlatma metnini okuduğunu işaretle.",
};
