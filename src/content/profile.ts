// Single source of truth for the site AND the RAG assistant.
// Taken from Elif_Ilkay_Ozkan_CV_Software_Engineer.pdf.
// Phone numbers and references are intentionally NOT included: whatever is not in
// this file cannot be shown on the site or said by the assistant.

export type Lang = "tr" | "en";
export type L = { tr: string; en: string };

export type Experience = {
  id: string;
  role: L;
  company: L;
  location: string;
  period: string;
  bullets: L[];
  tags: string[];
};

export type Project = {
  id: string;
  name: L;
  summary: L;
  tags: string[];
  ai: boolean;
  link?: string;
};

export type Certification = { name: string; issuer: string };

export type SkillGroup = { id: string; name: L; items: string[] };

export const profile = {
  name: "Elif İlkay Özkan",
  title: { tr: "Veri & Yapay Zekâ Mühendisi | Yazılım Mühendisi", en: "Data & AI Engineer | Software Engineer" },
  location: { tr: "İzmir, Türkiye", en: "İzmir, Turkey" },
  email: "elifilkayozkan@gmail.com",
  linkedin: "https://www.linkedin.com/in/elif-ilkay-%C3%B6zkan",
  github: "https://github.com/elifilkay",
  summary: {
    tr: "Teknolojiye, inovasyona ve sürekli öğrenmeye tutkulu bir Yazılım Mühendisliği mezunuyum. Akademik ve profesyonel projelerde veri odaklı çözümler, süreç otomasyonu ve yazılım uygulamaları geliştirdim. Dijital dönüşüm, yapay zekâ, makine öğrenmesi, IT/OT sistemleri, endüstriyel siber güvenlik, web teknolojileri ve mobil uygulama geliştirme alanlarıyla özellikle ilgileniyorum. Güçlü analitik ve problem çözme becerilerimle iş değeri yaratan yenilikçi çözümler geliştirmeye odaklanıyorum.",
    en: "Software Engineering graduate passionate about technology, innovation and continuous learning. Experienced in developing data-driven solutions, process automation and software applications through academic and professional projects. Particularly interested in digital transformation, artificial intelligence, machine learning, IT/OT systems, industrial cybersecurity, web technologies and mobile application development. Strong analytical and problem-solving skills with a commitment to developing innovative solutions that create business value.",
  },

  experience: [
    {
      id: "exp-tupras",
      role: { tr: "IT & OT Mühendisi", en: "IT & OT Engineer" },
      company: { tr: "TÜPRAŞ İzmir Rafinerisi", en: "TÜPRAŞ İzmir Refinery" },
      location: "Aliağa, İzmir",
      period: "10/2025 – 08/2026",
      tags: ["Dataiku", "PHD Historian", "Power BI", "Power Apps", "Power Automate", "SharePoint", "Copilot", "GenAI", "IT/OT"],
      bullets: [
        {
          tr: "U-100 Enerji Kritik KPI Takip ve Optimizasyon projesi için PHD proses historian'ından gelen zaman serisi verilerini işleyen Dataiku ETL veri hatları kurdum; bu sayede otomatik raporlama ve proses sapmalarının erken tespiti mümkün oldu.",
          en: "Built ETL data pipelines in Dataiku processing time-series data from the PHD process historian for the U-100 Energy Critical KPI Tracking & Optimization project, enabling automated reporting and early detection of process deviations.",
        },
        {
          tr: "Operasyonel izleme, proses optimizasyonu ve veriye dayalı karar alma için Power BI panoları ve otomatik raporlama çözümleri geliştirdim.",
          en: "Developed Power BI dashboards and automated reporting solutions for operational monitoring, process optimization and data-driven decision making.",
        },
        {
          tr: "IT ve OT ortamlarında 12 dijital dönüşüm projesine katkı verdim; aralarında Tank Mikser Titreşim İzleme, IoT Ağ Sağlık Kontrolü (Healthcheck) ve TÇM Envanter Zimmet Takibi var.",
          en: "Contributed to 12 digital transformation projects across IT and OT environments, including Tank Mixer Vibration Monitoring, IoT Network Healthcheck and TÇM Inventory Assignment Tracking.",
        },
        {
          tr: "Power Apps, Power Automate ve SharePoint ile düşük kodlu (low-code) uygulamalar geliştirdim ve iş akışlarını otomatikleştirdim.",
          en: "Built low-code applications and automated business workflows with Power Apps, Power Automate and SharePoint.",
        },
        {
          tr: "Copilot ajan geliştirme ile üretken yapay zekâ (GenAI) asistanları geliştirdim (IoT Tabanlı Asistan, IT Karbon Ayak İzi Asistanı) ve bilgi yönetimi çözümlerine katkı verdim.",
          en: "Developed GenAI assistants using Copilot agent development (IoT-Based Assistant, IT Carbon Footprint Assistant) and contributed to knowledge management solutions.",
        },
        {
          tr: "OT mimarileri, Purdue Modeli ve endüstriyel siber güvenlik kavramlarında uygulamalı deneyim kazandım.",
          en: "Gained hands-on exposure to OT architectures, the Purdue Model and industrial cybersecurity concepts.",
        },
      ],
    },
    {
      id: "exp-designtech",
      role: { tr: "Yazılım Geliştirici", en: "Software Developer" },
      company: { tr: "Designtech Makine ve Mühendislik Ltd. Şti.", en: "Designtech Machine and Engineering Ltd. Co." },
      location: "Gaziemir, İzmir",
      period: "07/2024 – 08/2024",
      tags: ["Java", "Windchill PLM", "SQL Server", "REST API", "Python"],
      bullets: [
        {
          tr: "Kurumsal veri entegrasyonu için Windchill PLM ve SQL Server ile entegre Java tabanlı uygulamalar geliştirdim.",
          en: "Developed Java-based applications integrated with Windchill PLM and SQL Server for enterprise data integration.",
        },
        {
          tr: "REST API entegrasyonlarına, web geliştirmeye ve Python tabanlı yazılım projelerine destek verdim.",
          en: "Supported REST API integrations, web development and Python-based software projects.",
        },
      ],
    },
    {
      id: "exp-labenko",
      role: { tr: "Yazılım Ar-Ge Stajyeri (Gönüllü)", en: "Software R&D Intern (Volunteer)" },
      company: { tr: "Labenko 2.0 Bilgi Teknolojileri A.Ş.", en: "Labenko 2.0 Information Technologies Inc." },
      location: "Balçova, İzmir",
      period: "10/2023 – 01/2024",
      tags: ["Testing", "HTML", "CSS", "JavaScript", "Node.js"],
      bullets: [
        {
          tr: "Yapay zekâ, robotik ve sağlık teknolojisi projelerinde yazılım testi, teknik dokümantasyon ve web geliştirme (HTML, CSS, JavaScript, Node.js) çalışmalarına destek verdim.",
          en: "Supported software testing, technical documentation and web development (HTML, CSS, JavaScript, Node.js) for AI, robotics and healthcare technology projects.",
        },
      ],
    },
    {
      id: "exp-deu",
      role: { tr: "Yazılım Stajyeri (Gönüllü)", en: "Software Intern (Volunteer)" },
      company: { tr: "Dokuz Eylül Üniversitesi Rektörlüğü", en: "Dokuz Eylül University Rectorate" },
      location: "Konak, İzmir",
      period: "07/2023 – 08/2023",
      tags: ["IdentityServer4", "OAuth 2.0", "OpenID Connect", "SSO", "Bootstrap"],
      bullets: [
        {
          tr: "IdentityServer4, OAuth 2.0 ve OpenID Connect ile geliştirilen Tek Oturum Açma (SSO) kimlik doğrulama sistemine katkı verdim; HTML, CSS ve Bootstrap ile web geliştirmeye destek oldum.",
          en: "Contributed to a Single Sign-On (SSO) authentication system built with IdentityServer4, OAuth 2.0 and OpenID Connect; supported web development with HTML, CSS and Bootstrap.",
        },
      ],
    },
  ] satisfies Experience[],

  projects: [
    {
      id: "proj-stil",
      name: { tr: "Stil Danışmanı — Yerel Yapay Zekâ Kıyafet Asistanı", en: "Stil Danışmanı — Local AI Outfit Advisor" },
      ai: true,
      tags: ["LLM", "RAG", "LangGraph", "LangChain", "Ollama", "gemma3:4b", "ChromaDB", "bge-m3", "SQLite", "Streamlit"],
      summary: {
        tr: "Kıyafet fotoğraflarını yerel bir görsel LLM ile (Ollama, gemma3:4b) JSON şemalı yapılandırılmış çıktı kullanarak etiketleyen ve kendini düzelten bir LangGraph iş akışıyla kombin öneren yapay zekâ asistanı. Akış; hava durumu API'sini, bir stil rehberi üzerinde RAG'i (LangChain, ChromaDB, bge-m3 embedding'leri) ve SQLite gardırop veritabanını birleştiriyor; arayüz Streamlit.",
        en: "AI outfit assistant that tags clothing photos with a local vision LLM (Ollama, gemma3:4b) using JSON-schema structured output, and suggests outfits through a self-correcting LangGraph workflow combining a weather API, RAG over a style guide (LangChain, ChromaDB, bge-m3 embeddings) and a SQLite wardrobe; Streamlit UI.",
      },
    },
    {
      id: "proj-retina",
      name: { tr: "RetinaAI — Sarı Nokta (AMD) Tespiti, Bitirme Projesi", en: "RetinaAI — Macular Degeneration (AMD) Detection, Graduation Project" },
      ai: true,
      tags: ["Deep Learning", "PyTorch", "InceptionV3", "Transfer Learning", "YOLOv8", "U-Net", "Computer Vision", "Flask", "REST API", "HTML/CSS/JS", "Bootstrap"],
      summary: {
        tr: "Retina (fundus) fotoğraflarından Yaşa Bağlı Makula Dejenerasyonu'nu (AMD, halk arasında sarı nokta hastalığı) erken tespit eden uçtan uca bir derin öğrenme ve web uygulaması; İzmir Ekonomi Üniversitesi bitirme projesi (FENG 498). Retina hastalıkları üzerinde YOLOv8, InceptionV3 ve U-Net ile çalışıldı; son sınıflandırıcı PyTorch'ta transfer öğrenmeyle eğitilmiş bir InceptionV3: ImageNet ağırlıklı omurganın üzerine 256 nöronlu katman, ReLU ve %40 Dropout'tan oluşan yeni bir sınıflandırma başlığı eklenerek görüntüyü 'AMD' ya da 'Sağlıklı' olarak sınıflandırıyor. Görüntüler 299×299'a boyutlandırılıp ImageNet istatistikleriyle normalize ediliyor; softmax olasılığı güven skoru olarak döndürülüyor. Model, Flask ile yazılmış bir REST API (/predict uç noktası, CORS, hata yönetimi) üzerinden sunuluyor. HTML, CSS, JavaScript ve Bootstrap ile geliştirilen web arayüzünde kullanıcı görüntüyü sürükle-bırak ile yüklüyor, önizlemesini görüyor; sonuç, güven yüzdesi ve renkli bir güven çubuğuyla gösteriliyor ve önceki analizler geçmiş listesinde tutuluyor.",
        en: "End-to-end deep learning and web application for early detection of Age-Related Macular Degeneration (AMD) from retinal (fundus) photographs; graduation project at Izmir University of Economics (FENG 498). Work on retinal diseases used YOLOv8, InceptionV3 and U-Net; the final classifier is an InceptionV3 trained in PyTorch with transfer learning: an ImageNet-pretrained backbone with a new classification head (256-unit layer, ReLU, 40% dropout) that labels an image as 'AMD' or 'Healthy'. Images are resized to 299×299 and normalized with ImageNet statistics; the softmax probability is returned as a confidence score. The model is served through a Flask REST API (/predict endpoint, CORS, error handling). In the web interface built with HTML, CSS, JavaScript and Bootstrap, users drag and drop an image, see a preview, and get the result with a confidence percentage and a colour-coded confidence bar; earlier analyses are kept in a history list.",
      },
    },
    {
      id: "proj-portfolio",
      name: { tr: "Bu Site — LLM Tabanlı RAG Portfolyo Asistanı", en: "This Site — LLM-Powered RAG Portfolio Assistant" },
      ai: true,
      tags: ["LLM", "RAG", "Gemini Embeddings", "BM25", "Gemini API", "Next.js", "TypeScript", "Streaming"],
      summary: {
        tr: "Ziyaretçilerin CV'm hakkında soru sorabildiği, kaynak gösteren LLM tabanlı bir yapay zekâ asistanı. CV ve proje bilgileri Türkçe ve İngilizce parçalara bölünüp Gemini'nin çok dilli embedding modeliyle vektörleştiriliyor; anlamsal (kosinüs) ve anahtar kelime (BM25) aramasını birleştiren hibrit arama, Türkçe terimleri İngilizce karşılıklarıyla da arıyor. Bulunan parçalar Gemini'ye veriliyor; model yalnızca bu kaynaklardan, [n] atıflarıyla ve akış (streaming) hâlinde yanıt veriyor, bilgi yoksa uydurmuyor. Model kullanılamazsa CV alıntılarına geri dönüyor; telefon ve referans bilgileri hiç yayımlanmıyor. Next.js 16 ve TypeScript ile, canvas tabanlı animasyonlu bir arayüzle geliştirildi.",
        en: "An LLM-powered assistant that lets visitors ask about my CV and cites its sources. CV and project content is split into Turkish and English chunks and embedded with Gemini's multilingual embedding model; hybrid search combines semantic (cosine) and keyword (BM25) retrieval and also searches Turkish terms by their English equivalents. Retrieved chunks are passed to Gemini, which answers only from them, with [n] citations, streamed, and says so when the information isn't there. If the model is unavailable it falls back to quoting the CV; phone numbers and references are never published. Built with Next.js 16 and TypeScript, with an animated canvas UI.",
      },
    },
    {
      id: "proj-openhands",
      name: { tr: "OpenHands — Uzun Soluklu Proje Ekipleri Platformu", en: "OpenHands — Platform for Long-Term Project Teams" },
      ai: false,
      tags: ["Next.js", "React", "TypeScript", "Fastify", "Prisma", "PostgreSQL", "Socket.IO", "Stripe Connect", "PWA", "Vitest"],
      summary: {
        tr: "Ekiplerin uzun soluklu projeler için üye bulduğu tam yığın (full-stack) bir platform: ücretli deneme süreçleri, emanette (escrow) tutulan kilometre taşı ödemeleri, ekip sohbeti, görev panosu ve doğrulanmış CV. Monorepo yapısında Fastify + Prisma + Socket.IO API'si, Stripe Connect ile emanet ödeme akışı, Next.js ile kurulabilir (PWA) web uygulaması ve ortak doğrulama şemaları (Zod) bulunuyor; API testleri Vitest ile yazıldı.",
        en: "Full-stack platform where teams find members for long-term projects: paid trials, milestone payments held in escrow, team chat, a task board and a verified CV. A monorepo with a Fastify + Prisma + Socket.IO API, Stripe Connect escrow payments, an installable Next.js web app (PWA) and shared validation schemas (Zod); API tests are written with Vitest.",
      },
    },
    {
      id: "proj-around",
      name: { tr: "Around — Yakınındaki Yerler ve Etkinlikler (Mobil)", en: "Around — Nearby Places & Events (Mobile)" },
      ai: false,
      tags: ["Flutter", "Dart", "flutter_map", "OpenStreetMap", "Overpass API", "Nominatim", "Ticketmaster API", "Geolocation"],
      summary: {
        tr: "Konuma göre yakındaki mekânları ve etkinlikleri keşfettiren Flutter mobil uygulaması. Mekânlar OpenStreetMap'ten (Overpass API; erişilemezse Nominatim'e otomatik geri dönüş) ve etkinlikler Ticketmaster API'sinden alınıyor; harita görünümü, kategoriler, kaydedilenler, profil ve yakındaki noktaları birleştiren kişiye özel yürüyüş rotası (Journey) sunuyor.",
        en: "Flutter mobile app for discovering nearby places and events by location. Places come from OpenStreetMap (Overpass API, with automatic fallback to Nominatim) and events from the Ticketmaster API; it offers a map view, categories, saved items, a profile and a personalised walking route (Journey) that links nearby spots.",
      },
    },
    {
      id: "proj-soluna",
      name: { tr: "SOLUNA — Kişisel Evrenin (iOS Mobil Uygulama)", en: "SOLUNA — Your Personal Universe (iOS Mobile App)" },
      ai: false,
      tags: ["Swift", "SwiftUI", "SceneKit", "SwiftData", "Swift Charts", "Flutter"],
      summary: {
        tr: "Ruh hâllerini, hedefleri, alışkanlıkları ve anıları yaşayan bir 3B galaksiye dönüştüren iOS uygulaması: alışkanlıklar tamamlandıkça büyüyen gezegenler, hedefler adım adım parlayan ön-yıldızlar, aynı temadaki anılar takımyıldızlar oluyor; ruh hâli nebula renklerini belirliyor. XP/seviye sistemi ve seriler var. SwiftUI, SceneKit, SwiftData ve Swift Charts ile harici bağımlılık olmadan yazıldı; bütün gezegen ve nebula dokuları prosedürel üretiliyor. Ayrıca bir Flutter sürümü var.",
        en: "iOS app that turns moods, goals, habits and memories into a living 3D galaxy: habits become planets that grow as they're completed, goals are protostars that brighten step by step, and related memories form constellations; mood sets the nebula colours. Includes an XP/level system and streaks. Written with SwiftUI, SceneKit, SwiftData and Swift Charts with no external dependencies; all planet and nebula textures are generated procedurally. There is also a Flutter version.",
      },
    },
    {
      id: "proj-saray",
      name: { tr: "Sarayın Gölgesi: Kayıp Mühür — Osmanlı Macera Oyunu", en: "Sarayın Gölgesi: The Lost Seal — Ottoman Adventure Game" },
      ai: false,
      tags: ["Godot 4", "GDScript", "Shaders", "Procedural Generation", "3D"],
      summary: {
        tr: "Osmanlı sarayında geçen 100 bölümlük 2.5D macera oyunu (Godot 4, GDScript). Bütün 3B modeller, çini desenleri, su/yaprak/kumaş efektleri, müzik ve ses efektleri kodla üretiliyor; projede dışarıdan alınmış hiçbir dosya yok. Klavye, gamepad ve dokunmatik kontrol, karakteri takip eden 360° kamera, tırmanma, atılma ve gizlenme mekanikleri içeriyor.",
        en: "100-level 2.5D adventure game set in an Ottoman palace (Godot 4, GDScript). All 3D models, tile patterns, water/foliage/cloth effects, music and sound effects are generated in code; the project uses no external assets. Supports keyboard, gamepad and touch, a 360° follow camera, and climbing, dash and stealth mechanics.",
      },
    },
    {
      id: "proj-perili",
      name: { tr: "Kaç! Perili Köşk — 3D Korku Koşu Oyunu", en: "Kaç! Perili Köşk — 3D Horror Runner" },
      ai: false,
      tags: ["Three.js", "WebGL", "JavaScript", "Game Design"],
      summary: {
        tr: "Tarayıcıda oynanan, Three.js ile yazılmış 3D korku temalı koşu oyunu: 10 perdede 100 bölüm ve her perdenin sonunda boss, 9 farklı yetenekli karakter, güçlendiriciler ve dükkân, farklı görev türleri ve sonsuz koşu modu. Telefonda kaydırma hareketleriyle de oynanıyor.",
        en: "Browser-based 3D horror runner built with Three.js: 100 levels across 10 acts with a boss at the end of each, 9 characters with distinct abilities, power-ups and a shop, several mission types and an endless mode. Playable with swipe gestures on phones.",
      },
    },
    {
      id: "proj-abyssia",
      name: { tr: "Abyssia — Derin Deniz Mobil Oyunu", en: "Abyssia — Deep-Sea Mobile Game" },
      ai: false,
      tags: ["HTML5 Canvas", "JavaScript", "Mobile Web", "Game Design"],
      summary: {
        tr: "Okyanusa gömülmüş Abyssia şehrini küçük bir denizaltıyla keşfettiğin, tek dosyalık mobil tarayıcı oyunu. Dalışta oksijen bitmeden hazine toplayıp yüzeye dönülüyor; bulunan eşyalar üsse yerleştirilip sürekli altın üretiyor, altınla gövde, motor ve oksijen yükseltmeleri alınıyor.",
        en: "Single-file mobile browser game about exploring the sunken city of Abyssia in a small submarine. Players collect treasure and surface before oxygen runs out; found items are placed in a base that keeps producing gold, which buys hull, engine and oxygen upgrades.",
      },
    },
    {
      id: "proj-bci",
      name: { tr: "Düşünceyle Hareket — Kodla Üretilen BCI Eğitim Videosu", en: "Moving by Thought — Code-Generated BCI Explainer Video" },
      ai: false,
      tags: ["Three.js", "GSAP", "Puppeteer", "FFmpeg", "Node.js"],
      summary: {
        tr: "Beyin-bilgisayar arayüzlerini (BCI) anlatan yaklaşık 1 dakikalık dikey (9:16) eğitim videosu, tamamen kodla üretiliyor: nokta bulutundan 3D beyin, nöron ve aksiyon potansiyeli animasyonları Three.js ve GSAP ile çiziliyor, kareler Puppeteer ile yakalanıp FFmpeg ile MP4'e dönüştürülüyor. Sahne süreleri seslendirmenin uzunluğuna göre otomatik ayarlanıyor, müzik konuşma sırasında kendiliğinden kısılıyor.",
        en: "A roughly one-minute vertical (9:16) explainer video about brain-computer interfaces (BCI), generated entirely in code: a point-cloud 3D brain and neuron / action-potential animations are drawn with Three.js and GSAP, frames are captured with Puppeteer and encoded to MP4 with FFmpeg. Scene durations adapt automatically to the voice-over, and music ducks under speech.",
      },
    },
    {
      id: "proj-u100",
      name: { tr: "U-100 Enerji Kritik KPI Takibi ve Optimizasyonu", en: "U-100 Energy Critical KPI Tracking & Optimization" },
      ai: false,
      tags: ["Dataiku", "Power BI", "PHD Historian", "Time-Series", "ETL"],
      summary: {
        tr: "PHD historian verileriyle enerji KPI izleme, trend analizi ve otomatik raporlama için Dataiku iş akışları ve Power BI panoları geliştirdim; proses sapmalarının erken tespitini ve daha hızlı operasyonel müdahaleyi sağladı (TÜPRAŞ).",
        en: "Developed Dataiku workflows and Power BI dashboards using PHD historian data for energy KPI monitoring, trend analysis and automated reporting, enabling early detection of process deviations and faster operational response (TÜPRAŞ).",
      },
    },
    {
      id: "proj-earthquake",
      name: { tr: "Deprem Trafik Optimizasyonu ve Tahliye Sistemi", en: "Earthquake Traffic Optimization & Evacuation System" },
      ai: true,
      tags: ["YOLOv8", "Dijkstra", "Flutter", "Computer Vision"],
      summary: {
        tr: "Gerçek zamanlı araç yoğunluğu tespiti için YOLOv8 ve güvenli tahliye rotaları için Dijkstra algoritması kullanan, Flutter mobil uygulamasına entegre yapay zekâ destekli trafik yönetim sistemi.",
        en: "AI-powered traffic management system using YOLOv8 for real-time vehicle density detection and Dijkstra's algorithm for safe evacuation routes, integrated into a Flutter mobile application.",
      },
    },
    {
      id: "proj-games",
      name: { tr: "Ancient Age Games — Yapay Zekâ Destekli Geliştirme", en: "Ancient Age Games — AI-Assisted Development" },
      ai: true,
      tags: ["JavaScript", "Canvas", "HTML", "CSS"],
      summary: {
        tr: "Claude Code ile yapay zekâ destekli geliştirme yaparak HTML, CSS ve JavaScript (Canvas) ile Antik Yunan temalı iki tarayıcı oyunu geliştirdim: bir sonsuz koşu oyunu ve bir tapınak savunma oyunu.",
        en: "Built two Ancient Greece-themed browser games, an endless runner and a temple-defense game, with HTML, CSS and JavaScript (Canvas) using AI-assisted development with Claude Code.",
      },
    },
    {
      id: "proj-docs",
      name: { tr: "Doküman Yönetim Sistemi", en: "Document Management System" },
      ai: false,
      tags: ["Java", "JDBC", "SQL"],
      summary: {
        tr: "Doküman yönetimi ve kullanıcı yetkilendirmesi için JDBC ve SQL veritabanı entegrasyonlu Java uygulaması.",
        en: "Java application with JDBC and SQL database integration for document management and user authorization.",
      },
    },
    {
      id: "proj-smartcity",
      name: { tr: "SmartCity Uygulaması", en: "SmartCity App" },
      ai: false,
      tags: ["Java", "OOP", "Design Patterns"],
      summary: {
        tr: "Vatandaşlar, sensörler ve altyapı arasındaki etkileşimleri OOP ve tasarım desenleri (Composite, Observer, Visitor) ile modelleyen Java şehir simülasyonu.",
        en: "Java city simulation using OOP and design patterns (Composite, Observer, Visitor) modeling interactions between citizens, sensors and infrastructure.",
      },
    },
    {
      id: "proj-petverse",
      name: { tr: "PetVerse Uygulaması", en: "PetVerse App" },
      ai: false,
      tags: ["Flutter", "Firebase", "Mobile"],
      summary: {
        tr: "Evcil hayvan profil yönetimi, bakım takibi ve bildirimler için Flutter ve Firebase tabanlı mobil uygulama.",
        en: "Flutter and Firebase-based mobile application for pet profile management, care tracking and notifications.",
      },
    },
    {
      id: "proj-robot",
      name: { tr: "En Kısa Yol Hesaplayan Robot (Robot Oyunu)", en: "Shortest Path Calculation Robot (Robot Game)" },
      ai: true,
      tags: ["Python", "A*", "Uniform Cost Search", "GUI"],
      summary: {
        tr: "A* ve Uniform Cost Search algoritmalarını kullanan, grafik arayüzle görselleştirilen Python tabanlı yol bulma uygulaması.",
        en: "Python-based pathfinding application using A* and Uniform Cost Search algorithms with a GUI visualization.",
      },
    },
  ] satisfies Project[],

  skills: [
    { id: "sk-ai", name: { tr: "Yapay Zekâ & Makine Öğrenmesi", en: "AI & Machine Learning" }, items: ["LLM", "RAG", "LangChain", "LangGraph", "Ollama (Local LLMs)", "ChromaDB & Embeddings", "GenAI / Copilot Agents", "scikit-learn", "TensorFlow / Keras", "PyTorch", "CNN", "YOLOv8", "U-Net", "InceptionV3", "OpenCV", "MATLAB"] },
    { id: "sk-data", name: { tr: "Veri Mühendisliği & Analitik", en: "Data Engineering & Analytics" }, items: ["Pandas", "NumPy", "PySpark", "ETL / Data Pipelines (Dataiku)", "Data Integration", "Time-Series & Historian Data", "Dremio", "Data Cleaning & Transformation", "Matplotlib", "Seaborn", "Jupyter Notebook", "Workflow Automation"] },
    { id: "sk-prog", name: { tr: "Programlama", en: "Programming" }, items: ["Python", "SQL", "Java", "Spring Boot", ".NET", "Node.js", "TypeScript", "Flask", "Fastify", "REST API Integration", "JDBC", "OOP & Design Patterns"] },
    { id: "sk-db", name: { tr: "Veritabanları", en: "Databases" }, items: ["SQL Server", "MySQL", "Firebase", "Process Historian Database (PHD)"] },
    { id: "sk-bi", name: { tr: "BI & Low-Code", en: "BI & Low-Code" }, items: ["Power BI", "Power Apps", "Power Automate", "SharePoint"] },
    { id: "sk-devops", name: { tr: "DevOps & Kalite", en: "DevOps & Quality" }, items: ["Git & GitHub", "CI/CD Pipelines", "Selenium", "JUnit", "Postman", "JIRA"] },
    { id: "sk-ind", name: { tr: "Endüstriyel Sistemler", en: "Industrial Systems" }, items: ["IT/OT Systems", "Purdue Model", "ICS Cybersecurity", "IoT"] },
    { id: "sk-web", name: { tr: "Web & Mobil", en: "Web & Mobile" }, items: ["HTML", "CSS", "JavaScript", "Bootstrap", "Next.js", "React", "Three.js", "Flutter", "Swift / SwiftUI", "Godot"] },
  ] satisfies SkillGroup[],

  education: [
    {
      id: "edu-ieu",
      school: { tr: "İzmir Ekonomi Üniversitesi", en: "Izmir University of Economics" },
      degree: { tr: "Yazılım Mühendisliği Lisans (İngilizce), %50 burslu", en: "B.Sc. Software Engineering (English), 50% Scholarship" },
      period: "2020 – 2025",
      note: { tr: "GNO: 3.1 • İngilizce Hazırlık Programı – 2020", en: "GPA: 3.1 • English Preparatory Program – 2020" },
    },
    {
      id: "edu-bal",
      school: { tr: "Bornova Anadolu Lisesi", en: "Bornova Anatolian High School" },
      degree: { tr: "Lise", en: "High School" },
      period: "2016 – 2020",
      note: { tr: "", en: "" },
    },
  ],

  // Source: LinkedIn "Licenses & certifications" (credential IDs intentionally omitted).
  certifications: [
    { name: "Python Programlama 201", issuer: "Turkcell Geleceği Yazanlar" },
    { name: "Prompt Mühendisliği", issuer: "Turkcell Geleceği Yazanlar" },
    { name: "AI Literacy", issuer: "IBM" },
    { name: "Registered Scrum Team Member (RSTM)", issuer: "Agile Education by Scrum Inc." },
    { name: "Low-Code Eğitimi", issuer: "Tüpraş" },
    { name: "BI Tools (Power Apps, Power BI, Copilot)", issuer: "Tüpraş" },
    { name: "Agile 101", issuer: "Softtech" },
    { name: "Business Analysis", issuer: "Monovi Information Technology" },
    { name: "Machine Learning", issuer: "Miuul" },
    { name: "Python Programming for Data Science", issuer: "Miuul" },
    { name: "Feature Engineering", issuer: "Miuul" },
    { name: "IBM ile Kodluyoruz: CyberStart Programı", issuer: "Kodluyoruz" },
    { name: "Cybersecurity Fundamentals", issuer: "IBM" },
    { name: "Explore Emerging Tech", issuer: "IBM" },
    { name: "Working in a Digital World: Professional Skills", issuer: "IBM" },
    { name: "İş Planı Oluşturma ve Zaman Yönetimi", issuer: "İzmir Ekonomi Üniversitesi" },
    { name: "Introduction to Machine Learning", issuer: "Global AI Hub" },
    { name: "Introduction to Python", issuer: "Global AI Hub" },
    { name: "HTML & CSS Course", issuer: "Noble Work Foundation" },
    { name: "SEMT'22", issuer: "Türkiye Endüstri Mühendisliği Toplulukları Birliği" },
    { name: "Introduction to AI, Robotics and Data", issuer: "Global AI Hub" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco" },
    { name: "Versiyon Kontrol ve Portfolyo Eğitimi", issuer: "Global AI Hub" },
  ] satisfies Certification[],


  languages: [
    { tr: "İngilizce — C1 (Profesyonel)", en: "English — C1 (Professional)" },
    { tr: "Almanca — A2", en: "German — A2" },
  ],

  volunteer: [
    {
      tr: "IEEE İzmir Ekonomi Üniversitesi Öğrenci Kolu — Bilgisayar Topluluğu (Computer Society) Komite Başkanı (2023–2024), Başkan Yardımcısı (2021–2023)",
      en: "IEEE İzmir University of Economics Student Branch — Computer Society Committee President (2023–2024), Vice President (2021–2023)",
    },
    {
      tr: "W-Energy For Equality Projesi — Temel Girişimcilik Eğitimi (2022)",
      en: "W-Energy For Equality Project — Basic Entrepreneurship Training (2022)",
    },
  ] as L[],
};

export type Profile = typeof profile;
