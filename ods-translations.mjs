import fs from 'node:fs';
import path from 'node:path';

const navKeys = ['home','services','projects','about','pricing','contact','talk','toggle'];
const heroKeys = ['badge','heading','highlight','description','start','work','design','web','software','explore'];
const translations = {
 en: [['Home','Services','Projects','About','Pricing','Contact','Let’s Talk','Toggle navigation'],['CREATIVE DIGITAL AGENCY','We turn ideas into','digital experiences.','We combine creative design, modern technology and innovative digital solutions to help businesses build their future.','Start a Project','Explore Our Work','GRAPHIC DESIGN','WEB DEVELOPMENT','SOFTWARE SOLUTIONS','Explore services']],
 ar: [['الرئيسية','الخدمات','المشاريع','من نحن','الأسعار','اتصل بنا','لنتحدث','فتح أو إغلاق القائمة'],['وكالة رقمية إبداعية','نحوّل الأفكار إلى','تجارب رقمية.','نجمع بين التصميم الإبداعي والتكنولوجيا الحديثة والحلول الرقمية المبتكرة لمساعدة الشركات على بناء مستقبلها.','ابدأ مشروعك','استكشف أعمالنا','التصميم الجرافيكي','تطوير المواقع','الحلول البرمجية','استكشف الخدمات']],
 fr: [['Accueil','Services','Projets','À propos','Tarifs','Contact','Discutons','Afficher ou masquer le menu'],['AGENCE DIGITALE CRÉATIVE','Nous transformons vos idées en','expériences numériques.','Nous associons design créatif, technologies modernes et solutions numériques innovantes pour aider les entreprises à construire leur avenir.','Démarrer un projet','Découvrir nos réalisations','DESIGN GRAPHIQUE','DÉVELOPPEMENT WEB','SOLUTIONS LOGICIELLES','Découvrir les services']],
 es: [['Inicio','Servicios','Proyectos','Nosotros','Precios','Contacto','Hablemos','Abrir o cerrar el menú'],['AGENCIA DIGITAL CREATIVA','Transformamos ideas en','experiencias digitales.','Combinamos diseño creativo, tecnología moderna y soluciones digitales innovadoras para ayudar a las empresas a construir su futuro.','Iniciar un proyecto','Explorar nuestro trabajo','DISEÑO GRÁFICO','DESARROLLO WEB','SOLUCIONES DE SOFTWARE','Explorar servicios']],
 de: [['Startseite','Leistungen','Projekte','Über uns','Preise','Kontakt','Kontakt aufnehmen','Menü öffnen oder schließen'],['KREATIVE DIGITALAGENTUR','Wir verwandeln Ideen in','digitale Erlebnisse.','Wir verbinden kreatives Design, moderne Technologie und innovative digitale Lösungen, um Unternehmen bei der Gestaltung ihrer Zukunft zu unterstützen.','Projekt starten','Unsere Arbeiten entdecken','GRAFIKDESIGN','WEBENTWICKLUNG','SOFTWARELÖSUNGEN','Leistungen entdecken']],
 it: [['Home','Servizi','Progetti','Chi siamo','Prezzi','Contatti','Parliamone','Apri o chiudi il menu'],['AGENZIA DIGITALE CREATIVA','Trasformiamo le idee in','esperienze digitali.','Uniamo design creativo, tecnologie moderne e soluzioni digitali innovative per aiutare le aziende a costruire il loro futuro.','Avvia un progetto','Scopri i nostri lavori','GRAPHIC DESIGN','SVILUPPO WEB','SOLUZIONI SOFTWARE','Scopri i servizi']],
 pt: [['Início','Serviços','Projetos','Sobre nós','Preços','Contato','Vamos conversar','Abrir ou fechar o menu'],['AGÊNCIA DIGITAL CRIATIVA','Transformamos ideias em','experiências digitais.','Combinamos design criativo, tecnologia moderna e soluções digitais inovadoras para ajudar empresas a construir seu futuro.','Iniciar um projeto','Conhecer nossos trabalhos','DESIGN GRÁFICO','DESENVOLVIMENTO WEB','SOLUÇÕES DE SOFTWARE','Conhecer os serviços']],
 zh: [['首页','服务','项目','关于我们','价格','联系我们','与我们交流','打开或关闭菜单'],['创意数字服务机构','我们将创意转化为','数字体验。','我们融合创意设计、现代技术与创新数字解决方案，助力企业构建未来。','开启项目','探索我们的作品','平面设计','网站开发','软件解决方案','探索服务']],
 ja: [['ホーム','サービス','プロジェクト','私たちについて','料金','お問い合わせ','ご相談ください','メニューの開閉'],['クリエイティブデジタルエージェンシー','アイデアを形にし、','デジタル体験へ。','創造的なデザイン、最新技術、革新的なデジタルソリューションを組み合わせ、企業の未来づくりを支援します。','プロジェクトを始める','制作実績を見る','グラフィックデザイン','ウェブ開発','ソフトウェアソリューション','サービスを見る']],
 ko: [['홈','서비스','프로젝트','회사 소개','가격','문의','상담하기','메뉴 열기 또는 닫기'],['크리에이티브 디지털 에이전시','아이디어를 현실로,','디지털 경험으로.','창의적인 디자인, 현대 기술, 혁신적인 디지털 솔루션을 결합해 기업의 미래를 만들어 갑니다.','프로젝트 시작','작업 사례 보기','그래픽 디자인','웹 개발','소프트웨어 솔루션','서비스 살펴보기']],
 tr: [['Ana Sayfa','Hizmetler','Projeler','Hakkımızda','Fiyatlar','İletişim','Konuşalım','Menüyü aç veya kapat'],['YARATICI DİJİTAL AJANS','Fikirleri dönüştürüyoruz:','dijital deneyimlere.','İşletmelerin geleceklerini inşa etmelerine yardımcı olmak için yaratıcı tasarım, modern teknoloji ve yenilikçi dijital çözümleri bir araya getiriyoruz.','Proje Başlat','Çalışmalarımızı Keşfet','GRAFİK TASARIM','WEB GELİŞTİRME','YAZILIM ÇÖZÜMLERİ','Hizmetleri Keşfet']],
 ru: [['Главная','Услуги','Проекты','О нас','Цены','Контакты','Обсудим проект','Открыть или закрыть меню'],['КРЕАТИВНОЕ ЦИФРОВОЕ АГЕНТСТВО','Мы превращаем идеи в','цифровые решения.','Мы объединяем креативный дизайн, современные технологии и инновационные цифровые решения, чтобы помочь компаниям строить будущее.','Начать проект','Посмотреть наши работы','ГРАФИЧЕСКИЙ ДИЗАЙН','ВЕБ-РАЗРАБОТКА','ПРОГРАММНЫЕ РЕШЕНИЯ','Посмотреть услуги']]
};
const root = process.cwd();
if (!fs.existsSync(path.join(root,'package.json')) || !fs.existsSync(path.join(root,'i18n','routing.ts')) || !fs.existsSync(path.join(root,'messages'))) {
  throw new Error('Run this script from the ods-website project folder.');
}
const obj = (keys,values) => Object.fromEntries(keys.map((key,i)=>[key,values[i]]));
const changes = Object.entries(translations).map(([locale,[nav,hero]])=>{
  if(nav.length!==navKeys.length || hero.length!==heroKeys.length) throw new Error('Invalid translation: '+locale);
  const file=path.join(root,'messages',locale+'.json');
  const existing=fs.existsSync(file)?fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim():'';
  const data=existing?JSON.parse(existing):{};
  if(!data || typeof data!=='object' || Array.isArray(data)) throw new Error('Invalid messages: '+locale);
  return {file,data:{...data,Navbar:{...data.Navbar,...obj(navKeys,nav)},Hero:{...data.Hero,...obj(heroKeys,hero)}}};
});
for(const {file,data} of changes){ fs.writeFileSync(file,JSON.stringify(data,null,2)+'\n','utf8'); console.log('Updated '+path.basename(file)); }
console.log('Done: 12 translation files updated.');
