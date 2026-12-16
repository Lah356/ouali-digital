import fs from "node:fs";
import path from "node:path";

const translations = {
  en: [
    "OUR EXPERTISE",
    "Solutions that",
    "drive growth.",
    "Combining creativity and technology to deliver digital solutions for modern businesses.",
    "Discuss your project",
    ["Graphic Design", "Creative visual identities, professional logos and print-ready designs.", "Branding|Logo Design|Print Design"],
    ["Web Development", "Modern, responsive and high-performance websites.", "Next.js|React|E-commerce"],
    ["App Development", "Modern mobile applications with intuitive interfaces.", "Android|React Native|Mobile UI"],
    ["Software Solutions", "Custom software and business management tools.", "Inventory|Dashboard|Database"],
    ["Digital Products", "Professional templates and downloadable digital resources.", "Templates|PNG|Digital Assets"],
    ["Technical Support", "Website maintenance and performance optimization.", "Maintenance|Performance|Support"],
  ],

  ar: [
    "خبراتنا",
    "حلول رقمية",
    "تدعم نمو أعمالك.",
    "نجمع بين الإبداع والتكنولوجيا لتقديم حلول رقمية للأعمال الحديثة.",
    "ناقش مشروعك معنا",
    ["التصميم الجرافيكي", "تصميم الهويات البصرية والشعارات والتصاميم الجاهزة للطباعة.", "الهوية البصرية|الشعارات|الطباعة"],
    ["تطوير المواقع", "مواقع إلكترونية حديثة ومتجاوبة وعالية الأداء.", "Next.js|React|التجارة الإلكترونية"],
    ["تطوير التطبيقات", "تطبيقات هاتف حديثة بواجهات سهلة الاستخدام.", "Android|React Native|واجهات التطبيقات"],
    ["الحلول البرمجية", "برامج مخصصة وأدوات لإدارة الأعمال.", "المخزون|لوحة التحكم|قواعد البيانات"],
    ["المنتجات الرقمية", "قوالب احترافية وموارد رقمية قابلة للتحميل.", "قوالب|PNG|موارد رقمية"],
    ["الدعم التقني", "صيانة المواقع وتحسين الأداء.", "الصيانة|الأداء|الدعم"],
  ],

  fr: [
    "NOTRE EXPERTISE",
    "Des solutions qui",
    "stimulent votre croissance.",
    "Nous associons créativité et technologie pour accompagner les entreprises modernes.",
    "Discutons de votre projet",
    ["Design graphique", "Identités visuelles, logos professionnels et créations pour impression.", "Identité visuelle|Logo|Impression"],
    ["Développement web", "Sites web modernes, réactifs et performants.", "Next.js|React|E-commerce"],
    ["Développement mobile", "Applications mobiles modernes et intuitives.", "Android|React Native|Interface mobile"],
    ["Solutions logicielles", "Logiciels personnalisés et outils de gestion.", "Stock|Tableau de bord|Base de données"],
    ["Produits numériques", "Modèles professionnels et ressources numériques.", "Modèles|PNG|Ressources"],
    ["Support technique", "Maintenance des sites et optimisation des performances.", "Maintenance|Performance|Assistance"],
  ],

  es: [
    "NUESTRA EXPERIENCIA",
    "Soluciones que",
    "impulsan tu crecimiento.",
    "Combinamos creatividad y tecnología para ofrecer soluciones digitales.",
    "Hablemos de tu proyecto",
    ["Diseño gráfico", "Identidades visuales, logotipos y diseños profesionales.", "Marca|Logotipos|Impresión"],
    ["Desarrollo web", "Sitios web modernos, adaptables y de alto rendimiento.", "Next.js|React|Comercio electrónico"],
    ["Desarrollo de aplicaciones", "Aplicaciones móviles modernas e intuitivas.", "Android|React Native|Interfaz móvil"],
    ["Soluciones de software", "Software personalizado para gestionar negocios.", "Inventario|Panel|Base de datos"],
    ["Productos digitales", "Plantillas profesionales y recursos digitales.", "Plantillas|PNG|Recursos"],
    ["Soporte técnico", "Mantenimiento y optimización de sitios web.", "Mantenimiento|Rendimiento|Soporte"],
  ],

  de: [
    "UNSERE EXPERTISE",
    "Lösungen, die",
    "Wachstum fördern.",
    "Wir verbinden Kreativität und Technologie für moderne Unternehmen.",
    "Besprechen Sie Ihr Projekt",
    ["Grafikdesign", "Professionelle Logos, Markenidentitäten und Druckdesigns.", "Branding|Logodesign|Druckdesign"],
    ["Webentwicklung", "Moderne, responsive und leistungsstarke Webseiten.", "Next.js|React|E-Commerce"],
    ["App-Entwicklung", "Moderne mobile Apps mit intuitiven Oberflächen.", "Android|React Native|Mobile UI"],
    ["Softwarelösungen", "Individuelle Software und digitale Geschäftslösungen.", "Inventar|Dashboard|Datenbank"],
    ["Digitale Produkte", "Professionelle Vorlagen und digitale Ressourcen.", "Vorlagen|PNG|Ressourcen"],
    ["Technischer Support", "Webseitenwartung und Leistungsoptimierung.", "Wartung|Leistung|Support"],
  ],

  it: [
    "LE NOSTRE COMPETENZE",
    "Soluzioni che",
    "favoriscono la crescita.",
    "Uniamo creatività e tecnologia per le aziende moderne.",
    "Parliamo del tuo progetto",
    ["Design grafico", "Identità visive, loghi e design professionale.", "Branding|Logo|Stampa"],
    ["Sviluppo web", "Siti web moderni, responsive e performanti.", "Next.js|React|E-commerce"],
    ["Sviluppo app", "Applicazioni mobili moderne e intuitive.", "Android|React Native|Interfaccia mobile"],
    ["Soluzioni software", "Software personalizzato per la gestione aziendale.", "Inventario|Dashboard|Database"],
    ["Prodotti digitali", "Modelli professionali e risorse digitali.", "Modelli|PNG|Risorse"],
    ["Supporto tecnico", "Manutenzione e ottimizzazione dei siti web.", "Manutenzione|Prestazioni|Supporto"],
  ],

  pt: [
    "NOSSA ESPECIALIDADE",
    "Soluções que",
    "impulsionam o crescimento.",
    "Combinamos criatividade e tecnologia para empresas modernas.",
    "Vamos falar sobre seu projeto",
    ["Design gráfico", "Identidades visuais, logotipos e designs profissionais.", "Marca|Logotipo|Impressão"],
    ["Desenvolvimento web", "Sites modernos, responsivos e de alto desempenho.", "Next.js|React|E-commerce"],
    ["Desenvolvimento de aplicativos", "Aplicativos móveis modernos e intuitivos.", "Android|React Native|Interface móvel"],
    ["Soluções de software", "Software personalizado para gestão empresarial.", "Estoque|Painel|Banco de dados"],
    ["Produtos digitais", "Modelos profissionais e recursos digitais.", "Modelos|PNG|Recursos"],
    ["Suporte técnico", "Manutenção e otimização de sites.", "Manutenção|Desempenho|Suporte"],
  ],

  zh: [
    "我们的专业服务",
    "数字解决方案",
    "助力业务增长。",
    "我们将创意与技术相结合，为现代企业提供数字解决方案。",
    "讨论您的项目",
    ["平面设计", "专业品牌视觉、标志及印刷设计。", "品牌设计|标志设计|印刷设计"],
    ["网站开发", "现代化、高性能响应式网站。", "Next.js|React|电子商务"],
    ["应用开发", "现代化且易于使用的移动应用程序。", "Android|React Native|移动界面"],
    ["软件解决方案", "定制软件和企业管理工具。", "库存|管理面板|数据库"],
    ["数字产品", "专业模板和可下载的数字资源。", "模板|PNG|数字资源"],
    ["技术支持", "网站维护与性能优化。", "维护|性能|支持"],
  ],

  ja: [
    "私たちの専門分野",
    "ビジネスの成長を",
    "支えるソリューション。",
    "創造性とテクノロジーを融合し、企業向けのデジタルソリューションを提供します。",
    "プロジェクトについて相談する",
    ["グラフィックデザイン", "ブランド、ロゴ、印刷物のデザイン。", "ブランディング|ロゴ|印刷"],
    ["ウェブ開発", "高性能でレスポンシブなウェブサイト。", "Next.js|React|ECサイト"],
    ["アプリ開発", "使いやすいモバイルアプリケーション。", "Android|React Native|モバイルUI"],
    ["ソフトウェア開発", "業務管理のためのカスタムソフトウェア。", "在庫管理|ダッシュボード|データベース"],
    ["デジタル製品", "プロ向けテンプレートとデジタル素材。", "テンプレート|PNG|デジタル素材"],
    ["技術サポート", "ウェブサイトの保守と最適化。", "保守|性能|サポート"],
  ],

  ko: [
    "전문 서비스",
    "비즈니스 성장을",
    "이끄는 솔루션.",
    "창의성과 기술을 결합하여 현대적인 디지털 솔루션을 제공합니다.",
    "프로젝트 상담하기",
    ["그래픽 디자인", "브랜드 아이덴티티, 로고 및 인쇄 디자인.", "브랜딩|로고|인쇄"],
    ["웹 개발", "현대적이고 반응형인 고성능 웹사이트.", "Next.js|React|전자상거래"],
    ["앱 개발", "직관적인 모바일 애플리케이션.", "Android|React Native|모바일 UI"],
    ["소프트웨어 솔루션", "맞춤형 소프트웨어 및 비즈니스 관리 도구.", "재고|대시보드|데이터베이스"],
    ["디지털 제품", "전문 템플릿과 다운로드 가능한 디지털 자료.", "템플릿|PNG|디지털 자료"],
    ["기술 지원", "웹사이트 유지보수 및 성능 최적화.", "유지보수|성능|지원"],
  ],

  tr: [
    "UZMANLIĞIMIZ",
    "Büyümeyi destekleyen",
    "dijital çözümler.",
    "Modern işletmeler için yaratıcılığı ve teknolojiyi birleştiriyoruz.",
    "Projenizi konuşalım",
    ["Grafik Tasarım", "Profesyonel logolar, marka kimliği ve baskı tasarımları.", "Marka|Logo|Baskı"],
    ["Web Geliştirme", "Modern, duyarlı ve yüksek performanslı web siteleri.", "Next.js|React|E-ticaret"],
    ["Uygulama Geliştirme", "Modern ve kullanıcı dostu mobil uygulamalar.", "Android|React Native|Mobil arayüz"],
    ["Yazılım Çözümleri", "Özel yazılımlar ve işletme yönetim araçları.", "Stok|Kontrol paneli|Veritabanı"],
    ["Dijital Ürünler", "Profesyonel şablonlar ve dijital kaynaklar.", "Şablonlar|PNG|Dijital kaynaklar"],
    ["Teknik Destek", "Web sitesi bakımı ve performans optimizasyonu.", "Bakım|Performans|Destek"],
  ],

  ru: [
    "НАША ЭКСПЕРТИЗА",
    "Решения для",
    "роста вашего бизнеса.",
    "Мы объединяем творчество и технологии для современных компаний.",
    "Обсудить ваш проект",
    ["Графический дизайн", "Фирменный стиль, логотипы и дизайн для печати.", "Брендинг|Логотипы|Печать"],
    ["Веб-разработка", "Современные адаптивные и производительные сайты.", "Next.js|React|Интернет-магазины"],
    ["Разработка приложений", "Современные и удобные мобильные приложения.", "Android|React Native|Интерфейс"],
    ["Программные решения", "Индивидуальное ПО и инструменты управления.", "Склад|Панель управления|База данных"],
    ["Цифровые продукты", "Профессиональные шаблоны и цифровые ресурсы.", "Шаблоны|PNG|Ресурсы"],
    ["Техническая поддержка", "Обслуживание и оптимизация веб-сайтов.", "Обслуживание|Производительность|Поддержка"],
  ],
};

const keys = [
  "design",
  "web",
  "app",
  "software",
  "products",
  "support",
];

for (const [locale, values] of Object.entries(translations)) {
  const [badge, heading, highlight, description, button, ...services] = values;

  const items = {};

  services.forEach(([title, description, tags], index) => {
    const [tag0, tag1, tag2] = tags.split("|");

    items[keys[index]] = {
      title,
      description,
      tag0,
      tag1,
      tag2,
    };
  });

  const file = path.join(process.cwd(), "messages", `${locale}.json`);

  const existing = JSON.parse(
    fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").trim() || "{}"
  );

  existing.Services = {
    badge,
    heading,
    highlight,
    description,
    button,
    items,
  };

  fs.writeFileSync(
    file,
    JSON.stringify(existing, null, 2),
    "utf8"
  );

  console.log(`Services translated: ${locale}`);
}

console.log("Done: Services translated into 12 languages.");