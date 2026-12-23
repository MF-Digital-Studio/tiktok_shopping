// Başvuru formlarının alanları ve metinleri. Sunucu eylemi de aynı tanımı doğrulamada kullanır.

export type FormType = "brand" | "creator";

export type FieldDef = {
  name: string;
  label: string;
  type: "text" | "email" | "select";
  /** Yalnızca `select` için. Sunucu da bu listeyle doğrular. */
  options?: string[];
  /** Boş bırakılabilir; etikette belirtilir. */
  optional?: boolean;
  inputMode?: "url";
  placeholder?: string;
  autoComplete?: string;
  autoCapitalize?: "none" | "words";
  maxLength: number;
};

type FormDef = {
  title: string;
  intro: string;
  subject: string;
  fields: FieldDef[];
};

const name: FieldDef = {
  name: "name",
  label: "Ad soyad",
  type: "text",
  autoComplete: "name",
  autoCapitalize: "words",
  maxLength: 120,
};

const email: FieldDef = {
  name: "email",
  label: "E-posta",
  type: "email",
  autoComplete: "email",
  autoCapitalize: "none",
  maxLength: 254,
};

const market: FieldDef = {
  name: "market",
  label: "Hedef satış pazarı",
  type: "text",
  placeholder: "Örn. Birleşik Krallık",
  maxLength: 120,
};

export const formDefs: Record<FormType, FormDef> = {
  brand: {
    title: "Marka başvurusu",
    intro: "Markanı kısaca anlat.",
    subject: "Yeni marka başvurusu",
    fields: [
      name,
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
      market,
      {
        name: "category",
        label: "Ürün veya içerik kategorisi",
        type: "text",
        placeholder: "Örn. güzellik, moda, teknoloji",
        maxLength: 200,
      },
    ],
  },
  creator: {
    title: "Creator başvurusu",
    intro: "Kendini kısaca anlat.",
    subject: "Yeni creator başvurusu",
    fields: [
      name,
      email,
      {
        name: "tiktok",
        label: "TikTok kullanıcı adı",
        type: "text",
        autoCapitalize: "none",
        placeholder: "@kullaniciadi",
        maxLength: 120,
      },
      {
        name: "followers",
        label: "Takipçi sayısı",
        type: "select",
        placeholder: "Aralık seç",
        options: ["1.000’den az", "1.000 – 10.000", "10.000 – 50.000", "50.000 – 250.000", "250.000’den fazla"],
        maxLength: 40,
      },
      market,
      {
        name: "category",
        label: "İçerik kategorisi",
        type: "text",
        placeholder: "Örn. güzellik, moda, teknoloji",
        maxLength: 200,
      },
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
  errorRequired: "Zorunlu alanları doldur.",
  errorEmail: "E-posta adresini kontrol et.",
};
