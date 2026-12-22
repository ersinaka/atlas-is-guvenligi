export const COMPANY = {
  name: "Atlas İş Güvenliği",
  legalName: "Atlas İş Güvenliği Malzemeleri",
  tagline: "CE ve EN Standartlarına Uygun Kurumsal İş Güvenliği Tedarikçisi",
  siteUrl: "https://atlas-delta-jade.vercel.app",
  rating: 4.3,
  ratingDisplay: "4,3",
  reviewCount: 30,
  address: "Cumhuriyet, Önal Sk. No:12, 34876 Kartal/İstanbul",
  street: "Cumhuriyet, Önal Sk. No:12",
  postalCode: "34876",
  district: "Kartal",
  city: "İstanbul",
  addressNote: "Yakacık - Adnan Kahveci Metro Durağı yakınında · Mağaza & Kurumsal Sevkiyat",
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

export interface GroupProductLine {
  code: string;
  name: string;
  brand: string;
  standard: string;
  spec: string;
}

export interface ProductGroup {
  slug: string;
  title: string;
  shortTitle: string;
  standards: string[];
  brands: string[];
  image: string;
  shortDesc: string;
  longDesc: string;
  sectors: string[];
  lines: GroupProductLine[];
  wholesaleNote: string;
}

export const PRODUCT_GROUPS: ProductGroup[] = [
  {
    slug: "kafa-goz-kulak-solunum",
    title: "Kafa, Göz/Yüz, Kulak ve Solunum Koruma",
    shortTitle: "Kafa, Göz, Kulak & Solunum",
    standards: ["CE", "EN 397", "EN 166", "EN 352", "EN 149", "EN 140"],
    brands: ["3M", "UVEX"],
    image: "/images/cat-head-eye-mask.jpg",
    shortDesc:
      "Endüstriyel baretler, buğu önleyici iş gözlükleri, yüz siperlikleri, kulaklıklar ile FFP2/FFP3 ve gaz maskeleri.",
    longDesc:
      "Yüksek darbe, uçuşan parçacık, endüstriyel gürültü ve solunum tehlikelerine karşı 3M ve UVEX başta olmak üzere sertifikalı kişisel koruyucu donanımlar sunuyoruz. Tüm ürünler CE uygunluk beyanı ve teknik föyleriyle sevk edilir.",
    sectors: ["İnşaat & Şantiye", "Metal İşleme", "Boyahane & Kimya", "Ağır Sanayi"],
    wholesaleNote: "20+ adet ve kutu bazlı kurumsal iskonto",
    lines: [
      {
        code: "ATL-KF-3001",
        name: "3M SecureFit Havalandırmalı Emniyet Bareti",
        brand: "3M",
        standard: "EN 397 · -30°C",
        spec: "UVicator sensörlü, 6 noktalı ayarlanabilir süspansiyon, kulaklık/siperlik uyumlu",
      },
      {
        code: "ATL-GZ-2104",
        name: "UVEX Pheos CX2 Buğu Önleyici Koruyucu Gözlük",
        brand: "UVEX",
        standard: "EN 166 · UV400",
        spec: "Supravision kalıcı buğu ve çizilme önleyici kaplama, Optik Sınıf 1",
      },
      {
        code: "ATL-KL-3402",
        name: "3M Peltor Optime II Gürültü Kulaklığı",
        brand: "3M",
        standard: "EN 352-1 · SNR 31 dB",
        spec: "Düşük frekanslı yüksek gürültü sönümleme, kafa bantlı ve baret montajlı",
      },
      {
        code: "ATL-SL-9332",
        name: "3M Aura 9332+ Ventilli FFP3 Solunum Maskesi",
        brand: "3M",
        standard: "EN 149 · FFP3 NR D",
        spec: "Cool Flow ventil, 3 panelli ergonomik yapı, tekli hijyenik paket",
      },
      {
        code: "ATL-SL-6200",
        name: "3M 6200 Yarım Yüz Gaz & Buhar Maskesi Seti",
        brand: "3M",
        standard: "EN 140 · EN 14387",
        spec: "Çift bayonet filtre bağlantısı, A1 / ABEK1 ve P3 partikül filtre uyumu",
      },
    ],
  },
  {
    slug: "is-eldivenleri",
    title: "İş Eldivenleri",
    shortTitle: "İş Eldivenleri",
    standards: ["CE", "EN 388", "EN 374", "EN 407"],
    brands: ["UVEX", "Atlas Pro"],
    image: "/images/cat-gloves-boots.jpg",
    shortDesc:
      "Mekanik risklere, kesilmeye, kimyasallara, yağa ve yüksek ısıya karşı sertifikalı endüstriyel iş eldivenleri.",
    longDesc:
      "Hassas montaj hatlarından ağır sac işleme ve kimyasal tesislere kadar her risk sınıfına uygun EN 388 ve EN 374 sertifikalı eldiven çözümlerini 7-11 beden aralığında koli bazlı stoktan tedarik ediyoruz.",
    sectors: ["Otomotiv & Yan Sanayi", "Cam & Sac İşleme", "Kimya Tesisleri", "Lojistik & Depo"],
    wholesaleNote: "120+ çift koli bazlı özel kurumsal fiyat",
    lines: [
      {
        code: "ATL-EL-6004",
        name: "UVEX Phynomic Kesilmeye Dirençli Montaj Eldiveni",
        brand: "UVEX",
        standard: "EN 388: 4X43C",
        spec: "Seviye C kesilme koruması, nefes alabilir aqua-polimer avuç kaplama",
      },
      {
        code: "ATL-EL-6012",
        name: "UVEX Unipur PU Kaplı Hassas Montaj Eldiveni",
        brand: "UVEX",
        standard: "EN 388: 4131X",
        spec: "Yüksek parmak hassasiyeti, kuru ve hafif yağlı parçalar için üstün kavrama",
      },
      {
        code: "ATL-EL-7410",
        name: "Kimyasal & Yağ Dirençli Uzun Nitril Eldiven",
        brand: "Atlas Pro",
        standard: "EN 374-1 Tip A · EN 388",
        spec: "33 cm uzun manşet, solvent ve asit bariyeri, kaymaz avuç içi dokusu",
      },
      {
        code: "ATL-EL-4070",
        name: "Kaynak ve Yüksek Isı Koruyucu Deri Eldiven",
        brand: "Atlas Pro",
        standard: "EN 407 · EN 12477 Tip A",
        spec: "Kevlar dikişli yarma sığır derisi, alev ve kaynak sıçramasına dayanıklı",
      },
    ],
  },
  {
    slug: "is-ayakkabilari",
    title: "İş Ayakkabıları",
    shortTitle: "İş Ayakkabıları",
    standards: ["CE", "EN ISO 20345", "S1P", "S3", "SRC", "ESD"],
    brands: ["UVEX", "Atlas Pro"],
    image: "/images/cat-boots.jpg",
    shortDesc:
      "Kompozit ve çelik burunlu, delinmeye dirençli ara tabanlı, suya ve kaymaya karşı sertifikalı iş botu ve ayakkabıları.",
    longDesc:
      "Uzun vardiya saatlerinde ayak yorgunluğunu azaltan ergonomik taban yapısı, 200 Joule darbe dayanımlı kompozit/çelik burun ve SRC kaymazlık sertifikasına sahip S1P ve S3 iş ayakkabıları sunuyoruz.",
    sectors: ["Fabrika & Üretim", "İnşaat & Şantiye", "Lojistik & Depo", "Elektronik (ESD)"],
    wholesaleNote: "15+ çift kurumsal iskonto · 36-48 numara stok",
    lines: [
      {
        code: "ATL-AY-8514",
        name: "UVEX Xenova S3 Kompozit Burunlu İş Ayakkabısı",
        brand: "UVEX",
        standard: "EN ISO 20345 S3 SRC · ESD",
        spec: "Metal içermeyen 200 J kompozit burun, delinmez ara taban, su itici üst yüzey",
      },
      {
        code: "ATL-AY-8520",
        name: "UVEX S1P Nefes Alabilir Yazlık İş Ayakkabısı",
        brand: "UVEX",
        standard: "EN ISO 20345 S1P SRC · ESD",
        spec: "Hafif mikrofiber yapı, üstün hava sirkülasyonu ve enerji emici topuk",
      },
      {
        code: "ATL-AY-9030",
        name: "Atlas Pro S3 Kışlık Deri Şantiye İş Botu",
        brand: "Atlas Pro",
        standard: "EN ISO 20345 S3 CI SRC",
        spec: "Su geçirmez tam cilt deri, soğuk yalıtımlı (CI) çift yoğunluklu PU/TPU taban",
      },
    ],
  },
  {
    slug: "yuksekte-calisma",
    title: "Yüksekte Çalışma Ekipmanları",
    shortTitle: "Yüksekte Çalışma",
    standards: ["CE", "EN 361", "EN 358", "EN 355", "EN 362"],
    brands: ["Atlas Pro"],
    image: "/images/cat-height-work.jpg",
    shortDesc:
      "Yüksekte güvenli çalışma ve düşüş durdurma için paraşüt tipi emniyet kemerleri, lanyardlar ve yaşam hatları.",
    longDesc:
      "Kategori III yüksek risk grubundaki tüm düşüş durdurma ekipmanlarımız seri numaralı, periyodik kontrol kartlı ve CE/EN sertifikalı olarak teslim edilir.",
    sectors: ["Çelik Konstrüksiyon", "Enerji & Telekom", "Çatı & Cephe İşleri", "Tersane"],
    wholesaleNote: "10+ set proje bazlı kurumsal teklif",
    lines: [
      {
        code: "ATL-YC-9100",
        name: "5 Noktalı Paraşüt Tipi Tam Vücut Emniyet Kemeri",
        brand: "Atlas Pro",
        standard: "EN 361 · EN 358 · EN 813",
        spec: "Sırt, göğüs ve yan D-halkaları, ergonomik bel destek pedi, 140 kg sertifikalı",
      },
      {
        code: "ATL-YC-9240",
        name: "Çift Kollu (Y Tipi) Şok Emicili Lanyard Seti",
        brand: "Atlas Pro",
        standard: "EN 355 · EN 354 · EN 362",
        spec: "2 adet 55 mm alüminyum iskele kancası, <6 kN darbe sönümleyici paket",
      },
      {
        code: "ATL-YC-9310",
        name: "Otomatik Geri Sarmalı Düşüş Durdurucu (SRL)",
        brand: "Atlas Pro",
        standard: "EN 360",
        spec: "Galvaniz çelik halat veya yüksek mukavemetli kolon, hızlı kilitleme mekanizması",
      },
    ],
  },
  {
    slug: "is-kiyafetleri",
    title: "İş Kıyafetleri",
    shortTitle: "İş Kıyafetleri",
    standards: ["CE", "EN ISO 20471", "EN ISO 11612", "EN 1149-5", "EN ISO 13688"],
    brands: ["SARA", "Atlas Kurumsal"],
    image: "/images/cat-workwear.jpg",
    shortDesc:
      "Standart iş elbiselerinin yanı sıra yüksek görünürlüklü (Hi-Vis), alev almaz ve teknik outdoor/softshell seçenekler.",
    longDesc:
      "SARA Workwear başta olmak üzere dört mevsim saha koşullarına uygun, dayanıklı kumaşlı ve kurumsal firma logosu baskı/nakış uygulamasına hazır iş kıyafetleri tedarik ediyoruz.",
    sectors: ["Karayolu & Altyapı", "Liman & Lojistik", "Petrokimya & Enerji", "Saha Mühendisliği"],
    wholesaleNote: "25+ adet logo baskı/nakışlı kurumsal üretim",
    lines: [
      {
        code: "ATL-IK-4071",
        name: "SARA Yüksek Görünürlüklü (Hi-Vis) 4'ü 1 Arada Parka",
        brand: "SARA",
        standard: "EN ISO 20471 Sınıf 3 · EN 343",
        spec: "Su geçirmez dış kabuk, çıkarılabilir polar içlik, segmentli reflektif bantlar",
      },
      {
        code: "ATL-IK-1161",
        name: "SARA Alev Almaz & Antistatik Çoklu Koruma Takımı",
        brand: "SARA",
        standard: "EN ISO 11612 · EN 1149-5",
        spec: "%99 pamuk / %1 karbon antistatik güç tutuşur kumaş, gizli çıtçıtlı pat",
      },
      {
        code: "ATL-IK-5080",
        name: "SARA Outdoor Teknik Softshell İş Ceketi",
        brand: "SARA",
        standard: "EN ISO 13688 · 8000 mm",
        spec: "3 katmanlı nefes alabilir TPU membran, rüzgar kesici, Cordura dirsek takviyesi",
      },
      {
        code: "ATL-IK-2010",
        name: "Standart Kurumsal Gabardin İş Pantolonu & Ceketi",
        brand: "SARA",
        standard: "EN ISO 13688",
        spec: "260-300 gr/m² dayanıklı gabardin, dizlik cepli ve çok fonksiyonlu takım cepleri",
      },
    ],
  },
  {
    slug: "trafik-ve-loto",
    title: "Trafik Malzemeleri ve LOTO",
    shortTitle: "Trafik & LOTO",
    standards: ["OSHA 1910.147", "CE", "EN 13422"],
    brands: ["Atlas LOTO"],
    image: "/images/cat-loto-traffic.jpg",
    shortDesc:
      "Tesis içi bakım güvenliği için kilitleme-etiketleme (LOTO) sistemleri ile reflektif trafik ve alan güvenliği ekipmanları.",
    longDesc:
      "Bakım ve onarım sırasında tehlikeli enerjilerin güvenli şekilde izole edilmesi için kapsamlı LOTO (Kilitleme-Etiketleme) istasyonları, kilitler ve tesis içi trafik yönlendirme ekipmanları sunuyoruz.",
    sectors: ["Üretim Tesisleri", "Elektrik Bakım Ekipleri", "Otopark & Lojistik", "Şantiyeler"],
    wholesaleNote: "Tesis bazlı komple LOTO projelendirme desteği",
    lines: [
      {
        code: "ATL-LT-8100",
        name: "Duvar Tipi LOTO Kilitleme-Etiketleme İstasyonu",
        brand: "Atlas LOTO",
        standard: "OSHA 1910.147",
        spec: "Dielektrik gövdeli renk kodlu emniyet kilitleri, hasp çoklayıcılar ve Türkçe etiketler",
      },
      {
        code: "ATL-LT-8140",
        name: "Elektrik Şalter, Sigorta ve Vana Kilitleme Seti",
        brand: "Atlas LOTO",
        standard: "OSHA 1910.147",
        spec: "MCB/MCCB şalter kilitleyiciler, küresel ve volanlı vana kilitleme aparatları",
      },
      {
        code: "ATL-TR-8300",
        name: "Reflektif PVC Trafik Konisi & Alan Bariyeri",
        brand: "Atlas LOTO",
        standard: "EN 13422",
        spec: "50 cm / 75 cm ağırlıklı tabanlı yüksek görünürlüklü trafik konileri ve şerit bariyerler",
      },
    ],
  },
];

export function getProductGroupBySlug(slug: string): ProductGroup | undefined {
  return PRODUCT_GROUPS.find((g) => g.slug === slug);
}

export const SECTORS = [
  {
    name: "İnşaat ve Altyapı",
    standards: "EN 397 · EN 361 · S3",
    desc: "Şantiye baretleri, paraşüt tipi emniyet kemerleri, S3 botlar, Hi-Vis kıyafetler ve trafik bariyerleri.",
  },
  {
    name: "Üretim ve Fabrika",
    standards: "EN 166 · EN 388 · LOTO",
    desc: "Buğu önleyici gözlükler, kesilmeye dirençli eldivenler, işitme koruyucular ve bakım LOTO istasyonları.",
  },
  {
    name: "Enerji ve Petrokimya",
    standards: "EN ISO 11612 · EN 1149-5",
    desc: "Alev almaz ve antistatik iş elbiseleri, gaz/buhar maskeleri, elektrik yalıtımlı baret ve eldivenler.",
  },
  {
    name: "Lojistik ve Liman",
    standards: "EN ISO 20471 · S1P / S3",
    desc: "Sınıf 3 yüksek görünürlüklü parkalar, kaymaz tabanlı iş ayakkabıları ve saha trafik ekipmanları.",
  },
  {
    name: "Metal ve Otomotiv",
    standards: "EN 388: C-F · EN 149 FFP3",
    desc: "Yüksek kesilme dirençli eldivenler, kaynak koruyucular, FFP3 toz maskeleri ve ESD iş ayakkabıları.",
  },
  {
    name: "Tersane ve Denizcilik",
    standards: "EN 361 · EN 140 · EN 343",
    desc: "Yüksekte çalışma yaşam hatları, boyahane solunum setleri ve su geçirmez teknik iş kıyafetleri.",
  },
];

export const CORPORATE_SERVICES = [
  {
    step: "01",
    title: "Toptan Fiyat & Özel İskonto",
    desc: "Fabrika, şantiye ve kurumsal satın alma departmanları için koli ve adet bazlı özel fiyatlandırma.",
  },
  {
    step: "02",
    title: "Teklif Usulü Sipariş Desteği",
    desc: "İhtiyaç listenize göre aynı gün yazılı teklif, CE uygunluk beyanları ve EN test belgeleri teslimi.",
  },
  {
    step: "03",
    title: "Kurumsal Logo Baskı & Nakış",
    desc: "Standart, Hi-Vis, alev almaz ve softshell iş kıyafetleri ile baretlerde kurumsal kimlik uygulaması.",
  },
  {
    step: "04",
    title: "Kartal Merkez Stok & Sevkiyat",
    desc: "Kartal/İstanbul mağazamızdan doğrudan teslimat veya İstanbul içi ve Türkiye geneli hızlı sevkiyat.",
  },
];

export const FEATURED_BRANDS = [
  {
    name: "3M",
    subtitle: "Solunum, İşitme ve Baş Koruması",
    desc: "Aura FFP2/FFP3 maskeler, 6200 serisi yarım yüz gaz maskeleri, Peltor kulaklıklar ve SecureFit baret/gözlük çözümleri.",
  },
  {
    name: "UVEX",
    subtitle: "Optik Koruma, Eldiven ve İş Ayakkabısı",
    desc: "Supravision buğu önleyici Pheos gözlükler, kesilmeye dirençli Phynomic eldivenler ve Xenova S1P/S3 iş ayakkabıları.",
  },
  {
    name: "SARA",
    subtitle: "Teknik ve Kurumsal İş Kıyafetleri",
    desc: "Standart iş elbiseleri, EN ISO 20471 yüksek görünürlüklü (Hi-Vis) seriler, alev almaz takımlar ve outdoor softshell ceketler.",
  },
];

export const EN_STANDARDS = [
  { code: "EN 397", title: "Endüstriyel Emniyet Baretleri", scope: "Darbe emilimi, delinme direnci ve alev dayanımı" },
  { code: "EN 166", title: "Kişisel Göz Koruması", scope: "Optik sınıf, mekanik darbe, sıvı sıçraması ve buğu direnci" },
  { code: "EN 149", title: "Partikül Filtreli Maskeler", scope: "FFP1 / FFP2 / FFP3 filtrasyon verimliliği" },
  { code: "EN 388", title: "Mekanik Risk Eldivenleri", scope: "Aşınma, kesilme (A-F), yırtılma ve delinme seviyeleri" },
  { code: "EN ISO 20345", title: "Emniyet İş Ayakkabıları", scope: "200 J burun koruması, S1P / S3 sınıfları ve SRC kaymazlık" },
  { code: "EN 361", title: "Yüksekte Çalışma Kemerleri", scope: "Düşüş durdurma tam vücut kemerleri ve dinamik dayanım" },
  { code: "EN ISO 20471", title: "Yüksek Görünürlüklü Kıyafet", scope: "Sınıf 1-3 floresan kumaş ve retroreflektif bant alanı" },
  { code: "EN ISO 11612", title: "Isı ve Aleve Karşı Kıyafet", scope: "Konvektif ısı, radyant ısı ve alev sıçraması koruması" },
  { code: "OSHA 1910.147", title: "LOTO Enerji İzolasyonu", scope: "Bakım sırasında tehlikeli enerjinin kilitlenmesi ve etiketlenmesi" },
];

export const CORPORATE_FAQS = [
  {
    q: "Ürünleriniz CE ve EN standart belgeleriyle birlikte mi teslim ediliyor?",
    a: "Evet. Tedarik ettiğimiz tüm kişisel koruyucu donanımlar (KKD) AB 2016/425 Yönetmeliği'ne uygun CE işareti taşır; talep edildiğinde İSG denetimleriniz için uygunluk beyanları ve teknik föyler fatura ile birlikte iletilir.",
  },
  {
    q: "Toptan alımlarda ve kurumsal siparişlerde özel iskonto uygulanıyor mu?",
    a: "Evet. Bireysel mağaza satışlarımızın yanında fabrika, şantiye ve kurumsal satın alma departmanları için ürün grubu, koli ve adet hacmine göre özel iskontolu yazılı teklif hazırlıyoruz.",
  },
  {
    q: "İş kıyafetlerine ve baretlere firma logosu baskı veya nakış yapıyor musunuz?",
    a: "Evet. Standart iş elbiseleri, yüksek görünürlüklü (Hi-Vis) yelek/parkalar, softshell ceketler ve baretlerde kurumsal logonuzu nakış veya transfer baskı olarak uyguluyoruz.",
  },
  {
    q: "Kartal mağazanızdan elden teslim alabilir miyiz veya kargo gönderiyor musunuz?",
    a: "Cumhuriyet Mah., Önal Sk. No:12 Kartal/İstanbul adresindeki merkezimizden ürünleri yerinde inceleyip teslim alabilir, ayrıca İstanbul içi sevkiyat ve Türkiye geneli anlaşmalı kargo imkânından yararlanabilirsiniz.",
  },
];
