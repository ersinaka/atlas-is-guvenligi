export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  rating: string;
  reviewCount: number;
  address: string;
  addressNote: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDisplay: string;
  whatsappDigits: string;
  email: string;
  hours: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

export const COMPANY: CompanyInfo = {
  name: "Atlas İş Güvenliği",
  tagline: "CE ve EN Standartlarına Uygun Kişisel Koruyucu Donanım (KKD) Tedarikçisi",
  description:
    "İstanbul Kartal merkezli faaliyet gösteren Atlas İş Güvenliği; kafa, göz, kulak ve solunum koruyuculardan iş eldivenlerine, iş ayakkabılarından yüksekte çalışma, iş kıyafetleri, trafik ve LOTO ekipmanlarına kadar CE ve EN sertifikalı ürünlerde bireysel ve kurumsal toptan tedarik sunar.",
  rating: "4,3",
  reviewCount: 30,
  address: "Cumhuriyet, Önal Sk. No:12, 34876 Kartal/İstanbul",
  addressNote: "Yakacık – Adnan Kahveci Metro Durağı yakınında · Mağaza & Kurumsal Sevkiyat",
  phoneDisplay: "+90 216 451 11 25",
  phoneHref: "tel:+902164511125",
  whatsappDisplay: "+90 555 803 05 31",
  whatsappDigits: "905558030531",
  email: "info@atlasisguvenligi.com",
  hours: "Pazartesi – Cumartesi: 08:30 – 18:30",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul",
};

export type CategoryId =
  | "all"
  | "head-eye-ear"
  | "respiratory"
  | "gloves"
  | "footwear"
  | "height"
  | "workwear"
  | "traffic-loto";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel: string;
  standards: string;
  description: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "all",
    label: "Tüm Ürünler",
    shortLabel: "Tümü",
    standards: "CE · EN",
    description: "Tüm KKD, iş kıyafeti, trafik ve LOTO grupları",
  },
  {
    id: "head-eye-ear",
    label: "Kafa, Göz/Yüz & Kulak",
    shortLabel: "Kafa / Göz / Kulak",
    standards: "EN 397 · EN 166 · EN 352",
    description: "Baretler, buğu önleyici gözlükler, siperlikler ve kulaklıklar",
  },
  {
    id: "respiratory",
    label: "Solunum & Maskeler",
    shortLabel: "Solunum & Maske",
    standards: "EN 149 · EN 140",
    description: "FFP2/FFP3 toz maskeleri, yarım/tam yüz gaz maskeleri ve filtreler",
  },
  {
    id: "gloves",
    label: "İş Eldivenleri",
    shortLabel: "İş Eldivenleri",
    standards: "EN 388 · EN 374 · EN 407",
    description: "Kesilmeye dirençli, nitril kaplı, kimyasal ve ısı koruyucu eldivenler",
  },
  {
    id: "footwear",
    label: "İş Ayakkabıları",
    shortLabel: "İş Ayakkabıları",
    standards: "EN ISO 20345 S1P / S3",
    description: "Kompozit ve çelik burunlu, ESD ve kaymaz tabanlı iş ayakkabıları",
  },
  {
    id: "height",
    label: "Yüksekte Çalışma",
    shortLabel: "Yüksekte Çalışma",
    standards: "EN 361 · EN 358 · EN 355",
    description: "Paraşüt tipi emniyet kemerleri, şok emicili lanyardlar ve yaşam hatları",
  },
  {
    id: "workwear",
    label: "İş Kıyafetleri",
    shortLabel: "İş Kıyafetleri",
    standards: "EN ISO 20471 · EN ISO 11612",
    description: "Standart iş elbiseleri, Hi-Vis yüksek görünürlüklü, alev almaz ve softshell",
  },
  {
    id: "traffic-loto",
    label: "Trafik & LOTO",
    shortLabel: "Trafik & LOTO",
    standards: "OSHA 1910.147 · EN 13422",
    description: "Kilitleme-etiketleme istasyonları, emniyet kilitleri, trafik koni ve bariyerleri",
  },
];

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: "3M" | "UVEX" | "SARA" | "Atlas Pro";
  category: Exclude<CategoryId, "all">;
  standards: string[];
  image: string;
  summary: string;
  specs: string[];
  usageAreas: string[];
  minWholesale: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "3m-g3000-baret",
    sku: "ATL-KF-3001",
    name: "3M™ SecureFit™ Havalandırmalı Endüstriyel Baret",
    brand: "3M",
    category: "head-eye-ear",
    standards: ["CE", "EN 397", "-30°C"],
    image: "/images/cat-head-eye-mask.jpg",
    summary:
      "UVicator™ sensörlü, darbe emici ve 6 noktalı ayarlanabilir süspansiyon sistemine sahip hafif endüstriyel güvenlik bareti.",
    specs: [
      "UV ışınlarına maruz kalma göstergesi (UVicator™)",
      "Ayarlanabilir 6 noktalı tekstil baş bandı",
      "Kulaklık ve yüz siperliği entegrasyon kanalları",
      "Yüksek darbe ve yanal deformasyon direnci",
    ],
    usageAreas: ["İnşaat & Şantiye", "Ağır Sanayi", "Enerji & Altyapı"],
    minWholesale: "20+ adet kurumsal iskonto",
    featured: true,
  },
  {
    id: "uvex-pheos-gozluk",
    sku: "ATL-GZ-2104",
    name: "UVEX Pheos CX2 Buğu Önleyici Koruyucu Gözlük",
    brand: "UVEX",
    category: "head-eye-ear",
    standards: ["CE", "EN 166", "EN 170", "UV400"],
    image: "/images/cat-head-eye-mask.jpg",
    summary:
      "İç yüzeyde kalıcı buğu önleyici, dış yüzeyde çizilmeye ve kimyasallara dayanıklı uvex supravision excellence kaplamalı gözlük.",
    specs: [
      "X-tended Eyeshield alın ve burun koruması",
      "Metal içermeyen hafif ergonomik çerçeve",
      "Optik Sınıf 1 net görüş performansı",
      "Yüksek hızlı parçacık darbesine (F) dayanıklı",
    ],
    usageAreas: ["Üretim & Montaj", "Laboratuvar", "Talaşlı İmalat"],
    minWholesale: "25+ adet kurumsal iskonto",
    featured: true,
  },
  {
    id: "3m-peltor-kulaklik",
    sku: "ATL-KL-3402",
    name: "3M™ Peltor™ Optime II Yüksek Gürültü Kulaklığı",
    brand: "3M",
    category: "head-eye-ear",
    standards: ["CE", "EN 352-1", "SNR 31 dB"],
    image: "/images/cat-head-eye-mask.jpg",
    summary:
      "Düşük frekanslı yoğun endüstriyel gürültülerde üstün sönümleme sağlayan, sıvı ve köpük dolgulu konforlu kulak koruyucu.",
    specs: [
      "SNR 31 dB yüksek ses yalıtım değeri",
      "Geniş, basınç dağıtıcı sızdırmazlık yastıkları",
      "Baret montajlı ve kafa bantlı seçenekler",
      "Hijyen kiti ile kolay bakım ve uzun ömür",
    ],
    usageAreas: ["Metal İşleme", "Havalimanı & Lojistik", "Ağır Makine Parkurları"],
    minWholesale: "15+ adet kurumsal iskonto",
  },
  {
    id: "3m-aura-ffp3",
    sku: "ATL-SL-3933",
    name: "3M™ Aura™ 9332+ Ventilli FFP3 Solunum Maskesi",
    brand: "3M",
    category: "respiratory",
    standards: ["CE", "EN 149:2001+A1:2009", "FFP3 NR D"],
    image: "/images/cat-head-eye-mask.jpg",
    summary:
      "Cool Flow™ ventili sayesinde ısı ve nem birikimini azaltan, 3 panelli ergonomik tasarıma sahip yüksek filtrasyonlu FFP3 toz/sis maskesi.",
    specs: [
      "Düşük solunum dirençli filtre teknolojisi",
      "Gözlük buğulanmasını azaltan kabartmalı üst panel",
      "Hijyenik tekli ambalajlı katlanabilir yapı",
      "Yüksek tehlikeli ince tozlar ve aerosoller için FFP3 koruma",
    ],
    usageAreas: ["Kaynak & Taşlama", "İlaç & Kimya", "Dökümhane"],
    minWholesale: "10+ kutu toptan fiyat",
    featured: true,
  },
  {
    id: "3m-6200-gaz-maskesi",
    sku: "ATL-SL-6200",
    name: "3M™ 6200 Yarım Yüz Gaz & Buhar Maskesi Seti",
    brand: "3M",
    category: "respiratory",
    standards: ["CE", "EN 140", "EN 14387 ABEK1"],
    image: "/images/cat-head-eye-mask.jpg",
    summary:
      "Çift bayonet filtre bağlantılı, yeniden kullanılabilir hafif elastomer yarım yüz maskesi; organik/inorganik gaz ve partikül filtreleriyle uyumlu.",
    specs: [
      "Dengeli ağırlık dağılımı sağlayan çift filtre sistemi",
      "A1, ABEK1 ve P3 partikül filtre seçenekleri",
      "Hipoalerjenik yumuşak elastomer yüz contası",
      "Kolay temizlenebilir ve yedek parça destekli",
    ],
    usageAreas: ["Boyahane & Kaplama", "Petrokimya", "Endüstriyel Temizlik"],
    minWholesale: "10+ set kurumsal iskonto",
  },
  {
    id: "uvex-phynomic-eldiven",
    sku: "ATL-EL-6004",
    name: "UVEX Unipur / Phynomic Kesilmeye Dirençli İş Eldiveni",
    brand: "UVEX",
    category: "gloves",
    standards: ["CE", "EN 388: 4X43C", "OEKO-TEX®"],
    image: "/images/cat-gloves-boots.jpg",
    summary:
      "Yüksek kesilme koruması (Seviye C) ile hassas kavrama kabiliyetini birleştiren, nefes alabilen aqua-polimer / nitril kaplamalı montaj eldiveni.",
    specs: [
      "EN 388 aşınma 4, yırtılma 4, kesilme C seviyesi",
      "Kuru ve hafif nemli ortamlarda üstün tutuş",
      "Cilt dostu, solvent içermeyen dermatolojik onaylı yapı",
      "7–11 arası tam beden stok desteği",
    ],
    usageAreas: ["Otomotiv & Yan Sanayi", "Cam & Sac İşleme", "Hassas Montaj"],
    minWholesale: "120+ çift koli bazlı iskonto",
    featured: true,
  },
  {
    id: "atlas-nitril-kimyasal-eldiven",
    sku: "ATL-EL-7410",
    name: "Atlas Pro Kimyasal & Yağ Dirençli Nitril Eldiven",
    brand: "Atlas Pro",
    category: "gloves",
    standards: ["CE", "EN 374-1 Tip A", "EN 388"],
    image: "/images/cat-gloves-boots.jpg",
    summary:
      "Solvent, asit ve endüstriyel yağlara karşı yüksek bariyer sağlayan, kaymaz avuç içi dokulu uzun manşetli nitril koruyucu eldiven.",
    specs: [
      "33 cm uzun koruyucu manşet yapısı",
      "Pamuk floklu ter emici iç astar",
      "Asit, alkali ve hidrokarbonlara karşı test edilmiş",
      "Kaymaz baklava desenli avuç içi kavraması",
    ],
    usageAreas: ["Kimya Tesisleri", "Bakım & Onarım", "Gıda & Hijyen"],
    minWholesale: "100+ çift toptan fiyat",
  },
  {
    id: "uvex-s3-ayakkabi",
    sku: "ATL-AY-8514",
    name: "UVEX 1 / 2 Xenova® S3 Kompozit Burunlu İş Ayakkabısı",
    brand: "UVEX",
    category: "footwear",
    standards: ["CE", "EN ISO 20345 S3 SRC", "ESD"],
    image: "/images/cat-gloves-boots.jpg",
    summary:
      "Metal içermeyen Xenova® kompozit burun, delinmeye dirençli ara taban ve yorgunluğu azaltan çift yoğunluklu poliüretan tabanlı S3 iş ayakkabısı.",
    specs: [
      "200 Joule darbe dayanımlı kompozit burun",
      "Suya dirençli nefes alabilir üst yüzey (WRU)",
      "ESD elektrostatik deşarj koruması (<35 MΩ)",
      "SRC sertifikalı yağ ve yakıta dayanıklı kaymaz taban",
    ],
    usageAreas: ["Fabrika & Üretim", "Lojistik & Depo", "Elektronik & Otomotiv"],
    minWholesale: "15+ çift kurumsal iskonto",
    featured: true,
  },
  {
    id: "atlas-yuksekte-kemer",
    sku: "ATL-YC-9100",
    name: "Atlas Pro 5 Noktalı Paraşüt Tipi Emniyet Kemeri",
    brand: "Atlas Pro",
    category: "height",
    standards: ["CE", "EN 361", "EN 358", "EN 813"],
    image: "/images/cat-height-work.jpg",
    summary:
      "Sırt, göğüs ve yan konumlandırma D-halkalarına sahip, nefes alabilen bel pedli ve hızlı kilitlenen alüminyum tokalı tam vücut emniyet kemeri.",
    specs: [
      "45 mm yüksek mukavemetli polyester kolon",
      "Düşüş göstergeli dikiş ve hızlı ayar tokaları",
      "Ergonomik bel destek pedi ve malzeme halkaları",
      "140 kg çalışma yüküne kadar sertifikalı",
    ],
    usageAreas: ["Çelik Konstrüksiyon", "Rüzgar Türbini & Enerji", "Çatı & Cephe İşleri"],
    minWholesale: "10+ adet kurumsal teklif",
    featured: true,
  },
  {
    id: "atlas-lanyard-yasam-hatti",
    sku: "ATL-YC-9240",
    name: "Çift Kollu (Y Tipi) Şok Emicili Lanyard & Karabin Seti",
    brand: "Atlas Pro",
    category: "height",
    standards: ["CE", "EN 355", "EN 354", "EN 362"],
    image: "/images/cat-height-work.jpg",
    summary:
      "Sürekli bağlı kalarak tırmanma imkânı sunan, 6 kN altı darbe kuvveti sağlayan entegre şok emicili ve geniş ağızlı iskele kancalı Y lanyard.",
    specs: [
      "2 adet 55 mm geniş ağızlı alüminyum iskele kancası",
      "Entegre enerji absorbe edici şok emici paket",
      "Elastik dokuma ile takılma riskini azaltan tasarım",
      "Periyodik kontrol etiketli ve seri numaralı",
    ],
    usageAreas: ["İskele & Şantiye", "Telekom Kuleleri", "Tersane & Liman"],
    minWholesale: "10+ adet kurumsal teklif",
  },
  {
    id: "sara-hivis-mont",
    sku: "ATL-IK-4071",
    name: "SARA Workwear Yüksek Görünürlüklü (Hi-Vis) 4'ü 1 Arada Parka",
    brand: "SARA",
    category: "workwear",
    standards: ["CE", "EN ISO 20471 Sınıf 3", "EN 343"],
    image: "/images/cat-workwear.jpg",
    summary:
      "Su ve rüzgar geçirmez dış kabuk, çıkarılabilir polar içlik ve segmentli yüksek yansıtıcı bantlarıyla dört mevsim tam görünürlük.",
    specs: [
      "EN ISO 20471 Sınıf 3 yüksek görünürlük sertifikası",
      "Kaynaklı su geçirmez dikişler (EN 343)",
      "Çıkarılabilir iç ceket ve gizli kapüşon",
      "Kurumsal firma logo baskı/nakış uygulamasına uygun",
    ],
    usageAreas: ["Karayolu & Altyapı", "Liman & Lojistik", "Havalimanı Yer Hizmetleri"],
    minWholesale: "25+ adet logo baskılı toptan üretim",
    featured: true,
  },
  {
    id: "sara-alev-almaz-tulum",
    sku: "ATL-IK-1161",
    name: "SARA Alev Almaz & Antistatik Çoklu Koruma İş Elbisesi",
    brand: "SARA",
    category: "workwear",
    standards: ["CE", "EN ISO 11612", "EN 1149-5", "EN ISO 11611"],
    image: "/images/cat-workwear.jpg",
    summary:
      "Isı, alev, kaynak sıçraması ve elektrostatik deşarja karşı sertifikalı, yüksek konforlu güç tutuşur iş ceketi ve pantolon takımı.",
    specs: [
      "Alev geciktirici %99 pamuk / %1 antistatik karbon lifli kumaş",
      "Gizli çıtçıtlı pat ve alev almaz reflektör şeritler",
      "Endüstriyel yıkamaya dayanıklı renk ve form kararlılığı",
      "Beden serisi: S – 4XL kurumsal stok",
    ],
    usageAreas: ["Petrokimya & Rafineri", "Enerji Dağıtım", "Kaynak & Metalurji"],
    minWholesale: "20+ takım özel iskonto",
  },
  {
    id: "sara-softshell-ceket",
    sku: "ATL-IK-5080",
    name: "SARA Outdoor Teknik Softshell İş Ceketi",
    brand: "SARA",
    category: "workwear",
    standards: ["CE", "EN ISO 13688", "8000 mm Su İtici"],
    image: "/images/cat-workwear.jpg",
    summary:
      "Saha mühendisleri ve teknik ekipler için rüzgar kesici, nefes alabilen, su itici membranlı ve reflektör detaylı modern softshell ceket.",
    specs: [
      "3 katmanlı nefes alabilir TPU membran (3000 g/m²/24h)",
      "Aşınmaya dayanıklı Cordura® dirsek takviyeleri",
      "Fermuarlı göğüs ve yan cepler, ayarlanabilir manşet",
      "Kurumsal nakış ve reflektör baskı seçeneği",
    ],
    usageAreas: ["Saha Mühendisliği", "Teknik Servis", "Lojistik & Depo Yönetimi"],
    minWholesale: "20+ adet kurumsal fiyat",
  },
  {
    id: "atlas-loto-istasyon",
    sku: "ATL-LT-8100",
    name: "Kilitleme-Etiketleme (LOTO) Bakım İstasyonu & Trafik Seti",
    brand: "Atlas Pro",
    category: "traffic-loto",
    standards: ["OSHA 1910.147", "CE", "EN 13422"],
    image: "/images/cat-loto-traffic.jpg",
    summary:
      "Enerji izolasyonu için yalıtkan gövdeli emniyet asma kilitleri, çoklu kilit çoklayıcılar (hasp), sigorta/vana kilitleyiciler ve reflektif trafik konileri.",
    specs: [
      "İletken olmayan (dielektrik) gövdeli renk kodlu LOTO kilitleri",
      "Anahtar tutmalı güvenlik mekanizması & Türkçe uyarı etiketleri",
      "Sigorta, şalter, küresel/volanlı vana kilitleme aparatları",
      "Yüksek görünürlüklü PVC trafik konileri, dikmeler ve şerit bariyerler",
    ],
    usageAreas: ["Bakım & Elektrik Ekipleri", "Fabrika Enerji İzolasyonu", "Saha Trafik Güvenliği"],
    minWholesale: "Tesis bazlı komple LOTO projelendirme",
    featured: true,
  },
];

export interface BrandSpotlight {
  name: string;
  origin: string;
  focus: string;
  highlights: string[];
}

export const FEATURED_BRANDS: BrandSpotlight[] = [
  {
    name: "3M",
    origin: "Global KKD Lideri",
    focus: "Solunum, İşitme, Baş & Göz Koruma",
    highlights: ["Aura™ FFP2/FFP3 Maskeler", "Peltor™ Kulaklıklar", "SecureFit™ Baret & Gözlük"],
  },
  {
    name: "UVEX",
    origin: "Alman Mühendisliği",
    focus: "Optik Koruma, Kesilmez Eldiven & S3 Ayakkabı",
    highlights: ["Supravision Buğu Önleyici Gözlük", "Phynomic / Unipur Eldiven", "Xenova® Kompozit Ayakkabı"],
  },
  {
    name: "SARA",
    origin: "Avrupa İş Kıyafetleri",
    focus: "Standart, Hi-Vis, Alev Almaz & Softshell",
    highlights: ["EN ISO 20471 Hi-Vis Koleksiyon", "EN ISO 11612 Alev Almaz", "Outdoor & Teknik Softshell"],
  },
  {
    name: "Atlas Pro & LOTO",
    origin: "Kurumsal Tedarik Serisi",
    focus: "Yüksekte Çalışma, Trafik & Kilitleme-Etiketleme",
    highlights: ["EN 361 Emniyet Kemerleri", "OSHA 1910.147 LOTO İstasyonları", "Trafik Koni & Bariyer Sistemleri"],
  },
];

export interface StandardRef {
  code: string;
  title: string;
  scope: string;
}

export const EN_STANDARDS: StandardRef[] = [
  { code: "EN 397", title: "Endüstriyel Emniyet Baretleri", scope: "Darbe emilimi, delinme direnci ve alev dayanımı" },
  { code: "EN 166", title: "Kişisel Göz Koruması", scope: "Optik sınıf, mekanik darbe, sıvı sıçraması ve buğu direnci" },
  { code: "EN 149", title: "Partikül Filtreli Maskeler", scope: "FFP1 / FFP2 / FFP3 filtrasyon verimliliği ve sızdırmazlık" },
  { code: "EN 388", title: "Mekanik Risk Eldivenleri", scope: "Aşınma, kesilme (A-F), yırtılma ve delinme performans seviyeleri" },
  { code: "EN ISO 20345", title: "Emniyet İş Ayakkabıları", scope: "200 J burun koruması, S1P / S3 sınıfları ve SRC kaymazlık" },
  { code: "EN 361", title: "Yüksekte Çalışma Kemerleri", scope: "Düşüş durdurma tam vücut kemerleri ve dinamik dayanım" },
  { code: "EN ISO 20471", title: "Yüksek Görünürlüklü Kıyafet", scope: "Sınıf 1-3 floresan kumaş ve retroreflektif şerit alanı" },
  { code: "OSHA 1910.147", title: "LOTO Enerji İzolasyonu", scope: "Bakım sırasında tehlikeli enerjinin kilitlenmesi ve etiketlenmesi" },
];
