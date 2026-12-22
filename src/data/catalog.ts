export const COMPANY = {
  name: "Atlas İş Güvenliği",
  legalName: "Atlas İş Güvenliği Malzemeleri",
  tagline: "CE ve EN Standartlarına Uygun Kurumsal İş Güvenliği Tedarikçisi",
  rating: "4,3",
  reviewCount: 30,
  address: "Cumhuriyet, Önal Sk. No:12, 34876 Kartal/İstanbul",
  district: "Kartal / İstanbul",
  phoneDisplay: "+90 216 451 11 25",
  phoneHref: "tel:+902164511125",
  whatsappDisplay: "+90 555 803 05 31",
  whatsappDigits: "905558030531",
  email: "info@atlasisguvenligi.com",
  hours: "Pazartesi - Cumartesi, 08:30 - 18:30",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul",
} as const;

export interface ProductGroup {
  id: string;
  title: string;
  standards: string;
  brands: string;
  image: string;
  shortDesc: string;
  items: string[];
  sectors: string;
}

export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    id: "kafa-goz-kulak-solunum",
    title: "Kafa, Göz/Yüz, Kulak ve Solunum Koruma",
    standards: "CE · EN 397 · EN 166 · EN 352 · EN 149",
    brands: "3M · UVEX",
    image: "/images/cat-head-eye-mask.jpg",
    shortDesc:
      "Endüstriyel baretler, buğu önleyici iş gözlükleri, yüz siperlikleri, kulaklıklar ile FFP2/FFP3 ve gaz maskeleri.",
    items: [
      "Havalandırmalı ve elektrik yalıtımlı baretler (EN 397)",
      "Buğu ve çizilme önleyici koruyucu gözlükler (EN 166)",
      "Yüksek gürültü sönümleyici kulaklık ve tıkaçlar (EN 352)",
      "Ventilli FFP2 / FFP3 toz maskeleri (EN 149)",
      "Yarım ve tam yüz gaz/buhar maskeleri ile filtreler (EN 140)",
    ],
    sectors: "İnşaat, metal işleme, kimya, boyahane ve üretim tesisleri",
  },
  {
    id: "is-eldivenleri",
    title: "İş Eldivenleri",
    standards: "CE · EN 388 · EN 374 · EN 407",
    brands: "UVEX · Atlas",
    image: "/images/cat-gloves-boots.jpg",
    shortDesc:
      "Mekanik risklere, kesilmeye, kimyasallara, yağa ve yüksek ısıya karşı sertifikalı endüstriyel iş eldivenleri.",
    items: [
      "Kesilmeye dirençli montaj eldivenleri (EN 388)",
      "Nitril ve poliüretan kaplı hassas kavrama eldivenleri",
      "Asit, solvent ve yağ bariyerli kimyasal eldivenler (EN 374)",
      "Kaynak ve yüksek ısı koruyucu deri eldivenler (EN 407)",
    ],
    sectors: "Otomotiv, sac/cam işleme, kimya, bakım ve lojistik",
  },
  {
    id: "is-ayakkabilari",
    title: "İş Ayakkabıları",
    standards: "CE · EN ISO 20345 S1P / S3 · ESD",
    brands: "UVEX · Atlas",
    image: "/images/cat-boots.jpg",
    shortDesc:
      "Kompozit ve çelik burunlu, delinmeye dirençli ara tabanlı, suya ve kaymaya karşı sertifikalı iş botu ve ayakkabıları.",
    items: [
      "S1P nefes alabilir yazlık iş ayakkabıları",
      "S3 suya dayanıklı kompozit ve çelik burunlu iş botları",
      "ESD elektrostatik deşarj korumalı ayakkabılar",
      "SRC yağ ve yakıta dayanıklı kaymaz taban seçenekleri",
    ],
    sectors: "Fabrika, depo, şantiye, elektronik ve ağır sanayi",
  },
  {
    id: "yuksekte-calisma",
    title: "Yüksekte Çalışma Ekipmanları",
    standards: "CE · EN 361 · EN 358 · EN 355",
    brands: "Atlas Pro",
    image: "/images/cat-height-work.jpg",
    shortDesc:
      "Yüksekte güvenli çalışma ve düşüş durdurma için paraşüt tipi emniyet kemerleri, lanyardlar ve yaşam hatları.",
    items: [
      "Çok noktalı paraşüt tipi tam vücut emniyet kemerleri (EN 361)",
      "Şok emicili tek ve çift kollu (Y tipi) lanyardlar (EN 355)",
      "Alüminyum karabinalar ve geniş ağızlı iskele kancaları (EN 362)",
      "Geri sarmalı düşüş durdurucular ve geçici yaşam hatları",
    ],
    sectors: "Çelik konstrüksiyon, enerji, çatı/cephe ve tersane",
  },
  {
    id: "is-kiyafetleri",
    title: "İş Kıyafetleri",
    standards: "CE · EN ISO 20471 · EN ISO 11612 · EN 13688",
    brands: "SARA · Atlas",
    image: "/images/cat-workwear.jpg",
    shortDesc:
      "Standart iş elbiselerinin yanı sıra yüksek görünürlüklü (Hi-Vis), alev almaz ve teknik outdoor/softshell seçenekler.",
    items: [
      "Standart gabardin iş pantolonu, ceket ve tulum serileri",
      "Yüksek görünürlüklü (Hi-Vis) reflektörlü yelek ve parkalar",
      "Alev almaz ve antistatik çoklu koruma iş elbiseleri",
      "Su itici, rüzgar kesici outdoor ve softshell ceketler",
      "Kurumsal firma logo baskı ve nakış uygulaması",
    ],
    sectors: "Karayolu, liman, petrokimya, lojistik ve saha mühendisliği",
  },
  {
    id: "trafik-ve-loto",
    title: "Trafik Malzemeleri ve LOTO",
    standards: "OSHA 1910.147 · CE · EN 13422",
    brands: "Atlas LOTO",
    image: "/images/cat-loto-traffic.jpg",
    shortDesc:
      "Tesis içi bakım güvenliği için kilitleme-etiketleme (LOTO) sistemleri ile reflektif trafik ve alan güvenliği ekipmanları.",
    items: [
      "Dielektrik gövdeli LOTO emniyet asma kilitleri ve istasyonları",
      "Şalter, sigorta, vana ve fiş kilitleme aparatları",
      "Çoklu kilit çoklayıcılar (hasp) ve Türkçe uyarı etiketleri",
      "Reflektif PVC trafik konileri, uyarı dikmeleri ve şerit bariyerler",
    ],
    sectors: "Üretim tesisleri, elektrik bakım ekipleri, otopark ve şantiyeler",
  },
];

export const CORPORATE_SERVICES = [
  {
    step: "01",
    title: "Kurumsal ve Toptan Fiyatlandırma",
    desc: "Fabrika, şantiye ve kurumsal satın alma departmanları için koli ve adet bazlı özel iskonto koşulları sunuyoruz.",
  },
  {
    step: "02",
    title: "Teklif Usulü ve Proje Bazlı Tedarik",
    desc: "İhtiyaç listenize göre aynı gün yazılı teklif hazırlıyor, CE ve EN uygunluk belgelerini eksiksiz teslim ediyoruz.",
  },
  {
    step: "03",
    title: "Kurumsal İş Kıyafeti ve Logo Uygulaması",
    desc: "Standart, Hi-Vis, alev almaz ve softshell iş kıyafetlerinde firma logonuzu baskı veya nakış olarak uyguluyoruz.",
  },
  {
    step: "04",
    title: "Kartal Merkez Stok ve Hızlı Sevkiyat",
    desc: "Kartal/İstanbul mağazamızdan doğrudan teslimatın yanında İstanbul içi ve Türkiye geneli düzenli sevkiyat sağlıyoruz.",
  },
];

export const FEATURED_BRANDS = [
  {
    name: "3M",
    subtitle: "Solunum, İşitme ve Baş Koruması",
    desc: "Aura FFP2/FFP3 maskeler, 6200 serisi gaz maskeleri, Peltor kulaklıklar ve SecureFit baret/gözlük çözümleri.",
  },
  {
    name: "UVEX",
    subtitle: "Optik Koruma, Eldiven ve İş Ayakkabısı",
    desc: "Buğu önleyici Pheos koruyucu gözlükler, kesilmeye dirençli Phynomic eldivenler ve Xenova S3 iş ayakkabıları.",
  },
  {
    name: "SARA",
    subtitle: "Teknik ve Kurumsal İş Kıyafetleri",
    desc: "Standart iş elbiseleri, EN ISO 20471 yüksek görünürlüklü (Hi-Vis) seriler, alev almaz takımlar ve outdoor softshell ceketler.",
  },
];
