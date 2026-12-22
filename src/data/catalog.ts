export const COMPANY = {
  name: "ATLAS İŞ GÜVENLİĞİ",
  shortName: "ATLAS",
  rating: "4,3",
  reviewCount: 30,
  address: "Cumhuriyet, Önal Sk. No:12, 34876 Kartal/İstanbul",
  district: "Kartal / İstanbul",
  phoneDisplay: "+90 216 451 11 25",
  phoneHref: "tel:+902164511125",
  whatsappDisplay: "+90 555 803 05 31",
  whatsappDigits: "905558030531",
  email: "info@atlasisguvenligi.com",
  hours: "Pzt - Cmt · 08:30 - 18:30",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Cumhuriyet,+%C3%96nal+Sk.+No:12,+34876+Kartal/%C4%B0stanbul",
} as const;

export type DivisionId =
  | "all"
  | "head-respiratory"
  | "gloves"
  | "footwear"
  | "height"
  | "workwear"
  | "traffic-loto";

export interface Division {
  id: Exclude<DivisionId, "all">;
  index: string;
  title: string;
  standards: string;
  brands: string;
  image: string;
  summary: string;
  span?: "wide" | "normal";
}

export const DIVISIONS: Division[] = [
  {
    id: "head-respiratory",
    index: "01",
    title: "Kafa, Göz/Yüz, Kulak & Solunum",
    standards: "EN 397 · EN 166 · EN 352 · EN 149",
    brands: "3M · UVEX",
    image: "/images/cat-head-eye-mask.jpg",
    summary: "Endüstriyel baretler, buğu önleyici koruyucu gözlükler, gürültü kulaklıkları, FFP2/FFP3 maskeler ve gaz filtreli yarım yüz maskeleri.",
    span: "wide",
  },
  {
    id: "workwear",
    index: "02",
    title: "İş Kıyafetleri (Hi-Vis, Alev Almaz, Softshell)",
    standards: "EN ISO 20471 · EN ISO 11612 · EN 13688",
    brands: "SARA · Atlas",
    image: "/images/cat-workwear.jpg",
    summary: "Standart iş elbiseleri, yüksek görünürlüklü parkalar, güç tutuşur antistatik takımlar ve teknik outdoor softshell ceketler.",
    span: "wide",
  },
  {
    id: "gloves",
    index: "03",
    title: "İş Eldivenleri",
    standards: "EN 388 · EN 374 · EN 407",
    brands: "UVEX · Atlas",
    image: "/images/cat-gloves-boots.jpg",
    summary: "Kesilmeye dirençli montaj eldivenleri, kimyasal ve yağ bariyerli nitril eldivenler, ısı ve kaynak koruyucular.",
  },
  {
    id: "footwear",
    index: "04",
    title: "İş Ayakkabıları",
    standards: "EN ISO 20345 S1P / S3 · ESD",
    brands: "UVEX · Atlas",
    image: "/images/cat-boots.jpg",
    summary: "Kompozit ve çelik burunlu, delinmeye dirençli ara tabanlı, SRC kaymaz ve ESD özellikli iş botu ve ayakkabıları.",
  },
  {
    id: "height",
    index: "05",
    title: "Yüksekte Çalışma",
    standards: "EN 361 · EN 358 · EN 355",
    brands: "Atlas Pro",
    image: "/images/cat-height-work.jpg",
    summary: "Paraşüt tipi tam vücut emniyet kemerleri, şok emicili Y lanyardlar, karabinalar ve geçici yatay/dikey yaşam hatları.",
  },
  {
    id: "traffic-loto",
    index: "06",
    title: "Trafik & LOTO Sistemleri",
    standards: "OSHA 1910.147 · EN 13422",
    brands: "Atlas LOTO",
    image: "/images/cat-loto-traffic.jpg",
    summary: "Kilitleme-etiketleme istasyonları, dielektrik emniyet kilitleri, vana/şalter kilitleyiciler, trafik koni ve bariyerleri.",
  },
];

export interface CatalogItem {
  id: string;
  sku: string;
  name: string;
  brand: "3M" | "UVEX" | "SARA" | "Atlas";
  division: Exclude<DivisionId, "all">;
  divisionLabel: string;
  standards: string;
  specLine: string;
  details: string[];
  wholesaleNote: string;
}

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "3m-baret",
    sku: "ATL-KF-3001",
    name: "3M SecureFit Havalandırmalı Emniyet Bareti",
    brand: "3M",
    division: "head-respiratory",
    divisionLabel: "Kafa & Solunum",
    standards: "CE · EN 397 · -30°C",
    specLine: "UVicator sensörlü, 6 noktalı ayarlanabilir baş bandı",
    details: [
      "Kulaklık ve yüz siperliği montaj yuvaları",
      "Darbe ve yanal deformasyon dayanımı",
      "Şantiye, ağır sanayi ve enerji sahaları",
    ],
    wholesaleNote: "20+ adet kurumsal iskonto",
  },
  {
    id: "uvex-gozluk",
    sku: "ATL-GZ-2104",
    name: "UVEX Pheos CX2 Buğu Önleyici Gözlük",
    brand: "UVEX",
    division: "head-respiratory",
    divisionLabel: "Kafa & Solunum",
    standards: "CE · EN 166 · UV400",
    specLine: "Supravision buğu ve çizilme önleyici, Optik Sınıf 1",
    details: [
      "Metal içermeyen hafif çerçeve, X-tended alın koruması",
      "Yüksek hızlı parçacık darbesine (F) dayanıklı",
      "Üretim hatları, talaşlı imalat ve laboratuvar",
    ],
    wholesaleNote: "25+ adet kurumsal iskonto",
  },
  {
    id: "3m-peltor",
    sku: "ATL-KL-3402",
    name: "3M Peltor Optime II Gürültü Kulaklığı",
    brand: "3M",
    division: "head-respiratory",
    divisionLabel: "Kafa & Solunum",
    standards: "CE · EN 352-1 · SNR 31 dB",
    specLine: "Sıvı ve köpük dolgulu geniş sızdırmazlık yastıkları",
    details: [
      "Kafa bantlı veya baret montajlı seçenek",
      "Düşük frekanslı yüksek endüstriyel gürültü sönümleme",
      "Değiştirilebilir hijyen kiti desteği",
    ],
    wholesaleNote: "15+ adet kurumsal iskonto",
  },
  {
    id: "3m-aura-ffp3",
    sku: "ATL-SL-9332",
    name: "3M Aura 9332+ Ventilli FFP3 Maske",
    brand: "3M",
    division: "head-respiratory",
    divisionLabel: "Kafa & Solunum",
    standards: "CE · EN 149 · FFP3 NR D",
    specLine: "Cool Flow ventil, 3 panelli katlanabilir gövde",
    details: [
      "Gözlük buğulanmasını azaltan kabartmalı üst panel",
      "Tekli hijyenik paketleme, düşük solunum direnci",
      "Kaynak, taşlama, dökümhane ve kimya sahaları",
    ],
    wholesaleNote: "10+ kutu toptan fiyat",
  },
  {
    id: "3m-6200",
    sku: "ATL-SL-6200",
    name: "3M 6200 Yarım Yüz Gaz & Buhar Maskesi",
    brand: "3M",
    division: "head-respiratory",
    divisionLabel: "Kafa & Solunum",
    standards: "CE · EN 140 · EN 14387",
    specLine: "Çift bayonet filtre yuvası, A1/ABEK1/P3 uyumlu",
    details: [
      "Hafif elastomer gövde, dengeli ağırlık dağılımı",
      "Boyahane, petrokimya ve solventli ortamlar",
      "Yedek filtre ve valf stok desteği",
    ],
    wholesaleNote: "10+ set kurumsal iskonto",
  },
  {
    id: "uvex-eldiven",
    sku: "ATL-EL-6004",
    name: "UVEX Phynomic Kesilmeye Dirençli Eldiven",
    brand: "UVEX",
    division: "gloves",
    divisionLabel: "İş Eldivenleri",
    standards: "CE · EN 388: 4X43C",
    specLine: "Seviye C kesilme koruması, aqua-polimer avuç kaplama",
    details: [
      "Kuru ve hafif nemli parçalarda hassas kavrama",
      "Solvent içermeyen nefes alabilir örme astar",
      "7 - 11 numara tam beden koli stoğu",
    ],
    wholesaleNote: "120+ çift koli iskontosu",
  },
  {
    id: "atlas-nitril",
    sku: "ATL-EL-7410",
    name: "Kimyasal & Yağ Dirençli Uzun Nitril Eldiven",
    brand: "Atlas",
    division: "gloves",
    divisionLabel: "İş Eldivenleri",
    standards: "CE · EN 374-1 Tip A · EN 388",
    specLine: "33 cm uzun manşet, kaymaz avuç içi dokusu",
    details: [
      "Solvent, asit, alkali ve endüstriyel yağ bariyeri",
      "Pamuk floklu ter emici iç kaplama",
      "Kimya tesisleri, bakım ve temizlik operasyonları",
    ],
    wholesaleNote: "100+ çift toptan fiyat",
  },
  {
    id: "uvex-s3-bot",
    sku: "ATL-AY-8514",
    name: "UVEX Xenova S3 Kompozit Burunlu İş Ayakkabısı",
    brand: "UVEX",
    division: "footwear",
    divisionLabel: "İş Ayakkabıları",
    standards: "CE · EN ISO 20345 S3 SRC · ESD",
    specLine: "200 J metal içermeyen burun, delinmez ara taban",
    details: [
      "Su itici üst yüzey (WRU), yağ ve yakıta dayanıklı SRC taban",
      "ESD elektrostatik deşarj koruması (<35 MOhm)",
      "36 - 48 numara kurumsal stok",
    ],
    wholesaleNote: "15+ çift kurumsal iskonto",
  },
  {
    id: "atlas-kemer",
    sku: "ATL-YC-9100",
    name: "5 Noktalı Paraşüt Tipi Emniyet Kemeri",
    brand: "Atlas",
    division: "height",
    divisionLabel: "Yüksekte Çalışma",
    standards: "CE · EN 361 · EN 358 · EN 813",
    specLine: "Sırt, göğüs ve yan D-halkaları, 140 kg sertifikalı",
    details: [
      "45 mm yüksek mukavemetli polyester kolon",
      "Hızlı kilitlenen alüminyum tokalar ve bel destek pedi",
      "Çelik konstrüksiyon, çatı, enerji ve cephe işleri",
    ],
    wholesaleNote: "10+ adet proje teklifi",
  },
  {
    id: "atlas-lanyard",
    sku: "ATL-YC-9240",
    name: "Çift Kollu (Y Tipi) Şok Emicili Lanyard Seti",
    brand: "Atlas",
    division: "height",
    divisionLabel: "Yüksekte Çalışma",
    standards: "CE · EN 355 · EN 354 · EN 362",
    specLine: "2 adet 55 mm alüminyum iskele kancası, <6 kN darbe",
    details: [
      "Sürekli bağlı tırmanış için Y tipi elastik kollar",
      "Entegre enerji absorbe edici şok emici paket",
      "Seri numaralı periyodik kontrol etiketi",
    ],
    wholesaleNote: "10+ adet proje teklifi",
  },
  {
    id: "sara-hivis",
    sku: "ATL-IK-4071",
    name: "SARA Yüksek Görünürlüklü (Hi-Vis) 4'ü 1 Arada Parka",
    brand: "SARA",
    division: "workwear",
    divisionLabel: "İş Kıyafetleri",
    standards: "CE · EN ISO 20471 Sınıf 3 · EN 343",
    specLine: "Su geçirmez dış kabuk, çıkarılabilir polar içlik",
    details: [
      "Kaynaklı dikişler, segmentli yüksek yansıtıcı bantlar",
      "Firma logosu baskı ve nakış uygulamasına uygun",
      "Karayolu, liman, lojistik ve gece sahaları",
    ],
    wholesaleNote: "25+ adet logo baskılı toptan",
  },
  {
    id: "sara-alevalmaz",
    sku: "ATL-IK-1161",
    name: "SARA Alev Almaz & Antistatik İş Elbisesi Takımı",
    brand: "SARA",
    division: "workwear",
    divisionLabel: "İş Kıyafetleri",
    standards: "CE · EN ISO 11612 · EN 1149-5",
    specLine: "%99 pamuk + %1 karbon antistatik güç tutuşur kumaş",
    details: [
      "Isı, alev ve kaynak sıçramasına (EN ISO 11611) dayanıklı",
      "Gizli çıtçıtlı pat ve alev almaz reflektör şeritler",
      "Petrokimya, rafineri, enerji ve metalurji",
    ],
    wholesaleNote: "20+ takım özel iskonto",
  },
  {
    id: "sara-softshell",
    sku: "ATL-IK-5080",
    name: "SARA Outdoor Teknik Softshell İş Ceketi",
    brand: "SARA",
    division: "workwear",
    divisionLabel: "İş Kıyafetleri",
    standards: "CE · EN ISO 13688 · 8000 mm",
    specLine: "3 katmanlı nefes alabilir TPU membran, rüzgar kesici",
    details: [
      "Aşınmaya dayanıklı dirsek takviyeleri ve reflektör biyeler",
      "Saha mühendisleri, teknik servis ve depo yönetimi",
      "S - 4XL beden serisi ve nakış desteği",
    ],
    wholesaleNote: "20+ adet kurumsal fiyat",
  },
  {
    id: "atlas-loto",
    sku: "ATL-LT-8100",
    name: "LOTO Kilitleme-Etiketleme İstasyonu & Trafik Seti",
    brand: "Atlas",
    division: "traffic-loto",
    divisionLabel: "Trafik & LOTO",
    standards: "OSHA 1910.147 · CE · EN 13422",
    specLine: "Dielektrik asma kilitler, çoklayıcı hasp, vana/şalter kilitleri",
    details: [
      "Anahtar tutmalı renk kodlu LOTO kilitleri ve Türkçe etiketler",
      "Sigorta, şalter ve vana kilitleme aparatları",
      "Reflektif PVC trafik konileri, dikmeler ve şerit bariyerler",
    ],
    wholesaleNote: "Tesis bazlı LOTO projelendirme",
  },
];

export const BRAND_COLUMNS = [
  {
    name: "3M",
    tag: "SOLUNUM · İŞİTME · BAŞ",
    lines: ["Aura FFP2 / FFP3 Maskeler", "6200 / 7500 Gaz Maskeleri", "Peltor Kulaklıklar", "SecureFit Baret & Gözlük"],
  },
  {
    name: "UVEX",
    tag: "OPTİK · ELDİVEN · AYAKKABI",
    lines: ["Pheos Supravision Gözlükler", "Phynomic / Unipur Eldiven", "Xenova S1P & S3 Ayakkabılar", "ESD Koruyucu Seriler"],
  },
  {
    name: "SARA",
    tag: "TEKNİK İŞ KIYAFETLERİ",
    lines: ["Standart İş Elbiseleri", "EN ISO 20471 Hi-Vis Serisi", "Alev Almaz & Antistatik", "Outdoor & Softshell Ceket"],
  },
] as const;

export const EN_MATRIX = [
  { code: "EN 397", label: "Endüstriyel Baret", detail: "Darbe emilimi ve delinme direnci" },
  { code: "EN 166", label: "Göz & Yüz Koruma", detail: "Optik sınıf ve parçacık darbesi" },
  { code: "EN 149", label: "Partikül Maskesi", detail: "FFP1 / FFP2 / FFP3 filtrasyon" },
  { code: "EN 388", label: "Mekanik Eldiven", detail: "Aşınma, kesilme (A-F), yırtılma" },
  { code: "EN ISO 20345", label: "İş Ayakkabısı", detail: "200 J burun, S1P / S3, SRC" },
  { code: "EN 361", label: "Yüksekte Çalışma", detail: "Tam vücut düşüş durdurma" },
  { code: "EN ISO 20471", label: "Yüksek Görünürlük", detail: "Sınıf 1-3 floresan & reflektör" },
  { code: "OSHA 1910.147", label: "LOTO İzolasyon", detail: "Enerji kilitleme ve etiketleme" },
] as const;
