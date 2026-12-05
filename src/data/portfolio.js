// Tout le contenu du portfolio : textes, projets, captures, couleurs.
// Les captures sont dans /public/projets/<projet>/.

const GH = "https://github.com/";

export const profile = {
  name: "Oussama Boukenze",
  firstName: "Oussama",
  role: ["Back-end", "Java Developer"],
  // Mets ta photo dans /public/photo.jpg puis remplace null par "/photo.jpg"
  photo: null,
  initials: "OB",
  intro:
    "Élève ingénieur en dernière année à l'EMSI Casablanca. Je construis des back-ends Spring Boot découpés en microservices, reliés par Kafka, RabbitMQ ou MQTT, et je les livre avec Docker, Helm et GitHub Actions.",
  pills: ["Casablanca, Maroc", "Stage PFE · fév. 2027"],
  contact: [
    { label: "Email", value: "oussamaboukenzepro@gmail.com", href: "mailto:oussamaboukenzepro@gmail.com" },
    { label: "GitHub", value: "oussamaboukenze", href: GH + "oussamaboukenze" },
    { label: "LinkedIn", value: "in/oussama-boukenze", href: "https://linkedin.com/in/oussama-boukenze" },
  ],
};

export const education = [
  { years: "2025 - 2027", school: "EMSI Casablanca", field: "Cycle d'ingénieur, Informatique et Réseaux" },
  { years: "2022 - 2023", school: "Faculté des Sciences El Jadida", field: "Licence pro, Administration des bases de données" },
  { years: "2019 - 2021", school: "Lycée Technique Settat", field: "BTS, Développement des systèmes d'information" },
];

export const experience = [
  {
    year: "2026",
    title: "6Solutions · Stage de fin d'année",
    text: "Portail interne de déploiement Kubernetes : 3 rôles, suivi temps réel, 47 tests automatisés, CI/CD GitHub Actions + Helm vers K3s sur Azure.",
  },
  {
    year: "2023",
    title: "TGCC Immobilier · Stage licence pro",
    text: "Application de gestion commerciale immobilière, web et mobile Android, et digitalisation de 3 pôles : comptabilité, RH, administration SI.",
  },
  { year: "2022", title: "2M Agency · Stage", text: "4 sites web livrés dans les délais pour des clients externes." },
  { year: "2021", title: "Green Power World · Stage BTS", text: "Réalisation et optimisation du site vitrine de l'agence." },
];

// Resume : les certifications les plus fortes (la liste complète est dans certGroups, plus bas).
export const certifications = [
  { year: "2026", title: "AZ-400 Certification Preparation", text: "Spécialisation · LearnKartS (Coursera)" },
  { year: "2026", title: "Learn Spring Boot in 100 Steps", text: "Spécialisation · Packt (Coursera)" },
  { year: "2026", title: "Microservice Architectures", text: "Vanderbilt University (Coursera)" },
  { year: "2026", title: "Oracle Fusion AI Agent Studio", text: "Oracle" },
];

// Section "Certifications" : tous les certificats Coursera, regroupés par thème.
// url = lien de vérification public du certificat.
const V = "https://www.coursera.org/account/accomplishments/verify/";
const S = "https://www.coursera.org/account/accomplishments/specialization/";
export const certStats = { specializations: 2, courses: 16 };
export const certGroups = [
  {
    theme: "Java & Spring Boot",
    items: [
      { title: "Learn Spring Boot in 100 Steps — Beginner to Expert", org: "Packt", date: "nov. 2026", url: S + "XDSKVHSU5FE1", specialization: true },
      { title: "Spring Boot Foundations", org: "Packt", date: "nov. 2026", url: V + "1XM19SH71TFG" },
      { title: "Testing and Advanced REST with Spring Boot", org: "Packt", date: "nov. 2026", url: V + "YM9GV3B4RZJX" },
      { title: "Advanced Spring Concepts and Functional Programming", org: "Packt", date: "nov. 2026", url: V + "LICTZDW0TPLW" },
      { title: "Zero to Hero: Master Java Spring Boot & JPA with Projects", org: "Packt", date: "nov. 2026", url: V + "2XZBHFVQWW3I" },
    ],
  },
  {
    theme: "Azure DevOps",
    items: [
      { title: "AZ-400 Certification Preparation", org: "LearnKartS", date: "nov. 2026", url: S + "1LEAQQKCOPSB", specialization: true },
      { title: "Azure DevOps Fundamentals and Agile Project Management", org: "LearnKartS", date: "nov. 2026", url: V + "QM9QXWARK7EN" },
      { title: "Azure Repos, Git, and GitHub for DevOps Engineers", org: "LearnKartS", date: "nov. 2026", url: V + "R6LAMAER2TA5" },
      { title: "Azure Pipelines: CI/CD Automation and Release Management", org: "LearnKartS", date: "nov. 2026", url: V + "8P68ZNDYWD04" },
      { title: "Azure Artifacts, Infrastructure as Code, Pipeline Automation", org: "LearnKartS", date: "nov. 2026", url: V + "FXOLLRFCSA62" },
      { title: "Azure Deployment Strategies, Containers, AKS, and Monitoring", org: "LearnKartS", date: "nov. 2026", url: V + "WZY04RWZX2HN" },
      { title: "Azure DevOps Security, Compliance, and Secrets Management", org: "LearnKartS", date: "nov. 2026", url: V + "ZMRAJXZBHA03" },
    ],
  },
  {
    theme: "Architecture & IA",
    items: [
      { title: "Microservice Architectures", org: "Vanderbilt University", date: "nov. 2026", url: V + "THNHSR3L3DFS" },
      { title: "Introduction to AI and Machine Learning", org: "LearnKartS", date: "nov. 2026", url: V + "ECYUQ1R739A1" },
      { title: "Oracle Fusion AI Agent Studio", org: "Oracle", date: "2026" },
    ],
  },
  {
    theme: "Data, Agile, Front & Mobile",
    items: [
      { title: "Introduction to Big Data", org: "UC San Diego", date: "avr. 2026", url: V + "0A6C8C6Y60U3" },
      { title: "Gestion de projet Agile", org: "Google", date: "avr. 2026", url: V + "RJHYUDPS0ZEE" },
      { title: "React Basics", org: "Meta", date: "déc. 2025", url: V + "EA37QIZ0PITY" },
      { title: "React Native", org: "Meta", date: "déc. 2025", url: V + "BMNDQWS7F42L" },
    ],
  },
];

export const techTiles = ["Java", "Spring", "Kafka", "Docker", "K8s", "React"];
export const softSkills = ["Communication", "Autonomie", "Binôme", "Adaptabilité"];
export const languages = [
  { name: "Arabe", level: "Maternelle" },
  { name: "Français", level: "Courant" },
  { name: "Anglais", level: "Courant" },
];
export const hobbies = [
  { name: "Photographie", icon: "camera" },
  { name: "Musique", icon: "headphones" },
  { name: "Football", icon: "ball" },
];

const img = (p, n) => `/projets/${p}/${n}.jpg`;

// Work : une "pub" par projet, comme les pages client du design.
// layout : feed | dark-story | collage | phone-center | game
export const works = [
  {
    id: "gecimmo",
    label: "Projet personnel · 2026",
    title: "GECIMMO",
    pitch: "L'ERP qui suit une vente immobilière de la première visite jusqu'au SAV.",
    text: "Refonte en microservices de l'application PHP que j'ai développée en stage chez TGCC Immobilier (2023). 8 services Spring Boot derrière une gateway Spring Cloud sécurisée par Keycloak, back-office React 19 + MUI, application mobile Flutter pour les commerciaux.",
    layout: "feed",
    theme: { bg: "#E9EEF5", band: "#D5DFEB", ink: "#14263d", pill: "#1F4E79", pillFg: "#ffffff" },
    feature: { src: img("gecimmo", "01-tableau-de-bord"), url: "gecimmo.ahi.ma" },
    shots: [
      { src: img("gecimmo", "02-projets-lots"), alt: "Projets et lots" },
      { src: img("gecimmo", "03-reservations"), alt: "Réservations" },
      { src: img("gecimmo", "04-encaissements"), alt: "Encaissements" },
      { src: img("gecimmo", "05-prospects"), alt: "Prospects" },
    ],
    colors: { type: "swatches", values: ["#1F4E79", "#7B5EA7", "#F6F7F9", "#FFFFFF"] },
    font: "Inter",
    stack: ["Java 17", "Spring Boot 3.5", "Spring Cloud", "Keycloak", "PostgreSQL", "RabbitMQ", "React 19", "MUI", "Flutter"],
    repo: GH + "oussamaboukenze/Gestion-commercial-immobilier",
  },
  {
    id: "kubeportal",
    label: "Stage 6Solutions · 2026",
    title: "KubePortal",
    pitch: "Déployer sur Kubernetes avec clarté et contrôle.",
    text: "Portail interne de déploiement : 3 rôles, métriques du cluster en direct, suivi des rollouts par SSE. Spring Boot (Java 21) + Angular, livré par GitHub Actions et Helm sur K3s (Azure).",
    layout: "dark-story",
    theme: { bg: "#0A1020", band: "#111a33", ink: "#ffffff", pill: "#2563EB", pillFg: "#ffffff", dark: true },
    feature: { src: img("kubeportal", "02-tableau-de-bord"), url: "portail.6solutions.ma/dashboard" },
    back: { src: img("kubeportal", "01-connexion"), url: "portail.6solutions.ma/login" },
    shots: [
      { src: img("kubeportal", "03-deploiements"), alt: "Déploiements" },
      { src: img("kubeportal", "04-detail-deploiement"), alt: "Détail d'un déploiement" },
      { src: img("kubeportal", "06-historique"), alt: "Historique des actions" },
    ],
    colors: { type: "donut", values: ["#2563EB", "#0A1020"] },
    font: "Inter",
    stack: ["Java 21", "Spring Boot", "PostgreSQL", "Angular", "SSE", "Helm", "K3s", "Azure", "GitHub Actions"],
    repo: GH + "20mouhcine/Portail-deploiement-kubernetes",
  },
  {
    id: "planif",
    label: "Projet de cours · 2026",
    title: "Planif-Scolaire",
    pitch: "Planifier un cours crée la feuille d'appel. Une absence prévient l'enseignant.",
    text: "Microservices Spring Cloud (gateway, référentiel, planning, présences, notifications) qui se parlent par événements Kafka, avec résilience et rate limiting sur la gateway.",
    layout: "collage",
    theme: { bg: "#ECEEF8", band: "#DADDF0", ink: "#1a1f4d", pill: "#223079", pillFg: "#ffffff" },
    feature: { src: img("planif", "02-emploi-du-temps"), url: "localhost:8080/emploi-du-temps" },
    left: { src: img("planif", "01-apercu"), url: "apercu" },
    right: { src: img("planif", "05-feuilles-appel-absences"), url: "feuilles-appel" },
    shots: [
      { src: img("planif", "04-planifier-un-cours"), alt: "Planifier un cours" },
      { src: img("planif", "08-emails-envoyes"), alt: "Emails envoyés par Kafka" },
      { src: img("planif", "10-services-eureka-routes"), alt: "Eureka et routes de la gateway" },
      { src: img("planif", "11-journal-des-requetes"), alt: "Journal des requêtes" },
    ],
    colors: { type: "swatches", values: ["#223079", "#3E4CB8", "#ECEEF8", "#FDFDFB"] },
    font: "Inter",
    stack: ["Java 17", "Spring Boot 3.5", "Spring Cloud Gateway", "Eureka", "Config Server", "Kafka", "H2"],
    repo: GH + "oussamaboukenze/Planif-Scolaire",
  },
  {
    id: "coldguard",
    label: "Projet en binôme · 2026",
    title: "ColdGuard",
    pitch: "Surveillance hospitalière en temps réel : chaque degré compte.",
    text: "Les capteurs publient en MQTT (HiveMQ Cloud), Spring Boot reçoit, stocke dans MongoDB et pousse les alertes au dashboard React par WebSocket.",
    layout: "phone-center",
    theme: { bg: "#E6F0EE", band: "#D2E5E1", ink: "#0d2f2b", pill: "#0B6860", pillFg: "#ffffff" },
    phone: { src: img("coldguard", "00-connexion-mobile"), alt: "Connexion ColdGuard" },
    shots: [
      { src: img("coldguard", "02-tableau-de-bord"), alt: "Tableau de bord" },
      { src: img("coldguard", "03-alertes"), alt: "Suivi des alertes" },
      { src: img("coldguard", "04-carte"), alt: "Carte des réfrigérateurs" },
      { src: img("coldguard", "05-historique-mesures"), alt: "Historique des mesures" },
    ],
    colors: { type: "donut", values: ["#0B6860", "#E8F0F3"] },
    font: "Inter",
    stack: ["Spring Boot", "MQTT", "HiveMQ", "MongoDB", "WebSocket", "React"],
    repo: GH + "oussamaboukenze/dashboard_temp_reel",
  },
  {
    id: "bankmap",
    label: "Projet data · janv. 2026",
    title: "Bank HeatMap",
    pitch: "1 201 agences bancaires du Maroc, notées et posées sur une carte.",
    text: "Les agences et leurs avis sont modélisés en graphe Neo4j (Agency → City). Une API Flask sert les requêtes Cypher, une interface Streamlit multipage affiche la heatmap, le dashboard et l'espace admin.",
    layout: "map",
    theme: { bg: "#F4F1EC", band: "#E8E2D8", ink: "#2a2118", pill: "#C8102E", pillFg: "#ffffff" },
    feature: { src: img("bankmap", "02-heatmap"), url: "localhost:8501/Heatmap" },
    shots: [
      { src: img("bankmap", "03-dashboard"), alt: "Dashboard : KPIs et répartition des scores" },
      { src: img("bankmap", "05-dashboard-top-villes"), alt: "Top 10 villes et score vs nombre d'avis" },
      { src: img("bankmap", "04-admin"), alt: "Admin : gestion des agences" },
    ],
    colors: { type: "swatches", values: ["#00AA00", "#FFA500", "#FF0000", "#FF4B4B"] },
    font: "Source Sans Pro",
    stack: ["Python", "Flask", "Streamlit", "Neo4j", "Cypher", "Folium", "Pandas"],
    repo: GH + "oussamaboukenze/Bank-HeatMap",
  },
  {
    id: "patchroom",
    label: "Projet personnel · en cours",
    title: "Patch Room",
    pitch: "Un simulateur 3D de cybersécurité défensive : on enquête, on corrige, on encaisse.",
    text: "Jeu Unity 6 (URP) en vue première personne. Le joueur suit une formation Linux, débloque le terminal, reçoit des tickets par mail et corrige des machines vulnérables : 12 enquêtes, tests de formation automatisés et build par GitHub Actions.",
    layout: "map",
    theme: { bg: "#0D1114", band: "#151B20", ink: "#ffffff", pill: "#46FE77", pillFg: "#0D1114", dark: true },
    feature: { src: img("patchroom", "01-poste-de-travail"), url: "Patch Room v0.7 — Unity 6" },
    shots: [
      { src: img("patchroom", "02-rue-medina"), alt: "La rue Médina devant le bureau" },
      { src: img("patchroom", "03-detail-pc"), alt: "Détail du poste" },
      { src: img("patchroom", "04-rue"), alt: "Vue de la rue" },
    ],
    colors: { type: "swatches", values: ["#121215", "#46FE77", "#6847FE", "#595048"] },
    font: "Consolas · Tahoma",
    stack: ["Unity 6", "C#", "URP", "Python", "GitHub Actions"],
    repo: GH + "oussamaboukenze/patch-room",
    // Mets repoPrivate: true si le dépôt redevient privé (le bouton proposera le code sur demande).
    repoPrivate: false,
  },
  {
    id: "agriwatch",
    label: "PFA en équipe · en cours",
    title: "AgriWatch",
    pitch: "Une ferme 3D qui envoie ses mesures comme une vraie.",
    text: "Six parcelles et 54 capteurs simulés sous Godot 4 alimentent en MQTT la plateforme de suivi et d'alertes Spring Boot / React / PostgreSQL.",
    layout: "game",
    theme: { bg: "#EEF3E4", band: "#DDE8CB", ink: "#24331a", pill: "#4E7A2E", pillFg: "#ffffff" },
    feature: { src: img("agriwatch", "01-simulation-3d"), url: "AgriWatch Simulator — Godot 4" },
    colors: { type: "swatches", values: ["#9EC181", "#A28661", "#FDDF89", "#4E7A2E"] },
    font: "Godot 4 · thème par défaut",
    stack: ["Godot 4", "GDScript", "Python", "MQTT", "Spring Boot", "React", "PostgreSQL"],
    repo: GH + "oussamaboukenze/agriwatch-simulator-godot",
  },
];
