// ─── CREATORS ────────────────────────────────────────────────────────────────
export const CREATORS = [
  { id:1,  name:"Léo D.",       role:"Vidéaste",           city:"Nantes",      rating:4.9, reviews:126, projects:34, bg:"linear-gradient(135deg,#121212,#202020)", avatarBg:"#242424", bio:"Spécialisé dans les contenus pour restaurants et commerces locaux. Sony FX3, mouvement fluide, ambiance chaleureuse." },
  { id:2,  name:"Manon B.",     role:"Photographe",        city:"Paris",       rating:4.8, reviews:98,  projects:28, bg:"linear-gradient(135deg,#101010,#181818)", avatarBg:"#181818", bio:"Photographe lifestyle & produit. Œil pour la lumière naturelle, post-prod soignée, livrables rapides." },
  { id:3,  name:"Yanis G.",     role:"Vidéaste · Monteur", city:"Lyon",        rating:4.9, reviews:176, projects:51, bg:"linear-gradient(135deg,#080808,#0f0f0f)", avatarBg:"#0f0f0f", bio:"Double compétence vidéo + montage. Reels, brand films, reportages." },
  { id:4,  name:"Julie M.",     role:"Photographe",        city:"Bordeaux",    rating:4.7, reviews:64,  projects:19, bg:"linear-gradient(135deg,#121212,#1c1c1c)", avatarBg:"#1c1c1c", bio:"Photo culinaire et boutique. Travaille avec des restaurants gastronomiques." },
  { id:5,  name:"Theo V.",      role:"Drone",              city:"Marseille",   rating:4.9, reviews:103, projects:42, bg:"linear-gradient(135deg,#070707,#0c0c0c)", avatarBg:"#0c0c0c", bio:"Pilote drone certifié S1/S3. Vues aériennes de commerces, events, immobilier." },
  { id:6,  name:"Alexandre F.", role:"Monteur",            city:"Toulouse",    rating:4.8, reviews:87,  projects:63, bg:"linear-gradient(135deg,#0e0e0e,#1a1a1a)", avatarBg:"#1a1a1a", bio:"Montage vidéo express. Reels, spots pub, after-movie. Rendu en 48h chrono." },
  { id:7,  name:"Camille R.",   role:"Vidéaste · UGC",     city:"Lille",       rating:4.8, reviews:77,  projects:31, bg:"linear-gradient(135deg,#0f0f0f,#181818)", avatarBg:"#181818", bio:"Contenu authentique style UGC pour les réseaux. Taux d'engagement élevé." },
  { id:8,  name:"Inès L.",      role:"Photographe",        city:"Strasbourg",  rating:4.9, reviews:112, projects:38, bg:"linear-gradient(135deg,#090909,#0f0f0f)", avatarBg:"#0f0f0f", bio:"Architecture intérieure & ambiance. Commerces, hôtels, restaurants." },
  { id:9,  name:"Hugo T.",      role:"UGC Creator",        city:"Rennes",      rating:4.7, reviews:59,  projects:22, bg:"linear-gradient(135deg,#0c0c0c,#131313)", avatarBg:"#131313", bio:"Créateur UGC natif mobile. Contenu spontané, crédible, performant." },
  { id:10, name:"Clara D.",     role:"UGC Creator",        city:"Nice",        rating:4.9, reviews:133, projects:47, bg:"linear-gradient(135deg,#0b0b0b,#151515)", avatarBg:"#151515", bio:"UGC lifestyle & beauté. Profil engagé, audience qualifiée." },
  { id:11, name:"Quentin P.",   role:"Vidéaste",           city:"Montpellier", rating:4.8, reviews:91,  projects:29, bg:"linear-gradient(135deg,#050505,#0b0b0b)", avatarBg:"#0b0b0b", bio:"Vidéaste sport & lifestyle. Ralentis, mouvements dynamiques, montage rythmé." },
  { id:12, name:"Sofia B.",     role:"Photographe",        city:"Paris",       rating:4.7, reviews:158, projects:55, bg:"linear-gradient(135deg,#0d0d0d,#151515)", avatarBg:"#151515", bio:"Photo mode & lifestyle premium. Travaille avec des enseignes nationales." },
];

export const CREATOR_FILTERS = ["Tous", "Vidéaste", "Photographe", "UGC Creator", "Monteur", "Drone"];

// ─── CITIES / COMMERCES ──────────────────────────────────────────────────────
export const CITIES = {
  "Nantes":    { lat:47.2184, lng:-1.5536, zoom:14, data:[
    { id:1, name:"Le Voyage à Nantes", type:"Restaurant",   rating:4.9, reviews:128, zone:"Centre-ville",  lat:47.2180, lng:-1.5540, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:2, name:"Café Scribe",        type:"Café",         rating:4.9, reviews:96,  zone:"Graslin",       lat:47.2120, lng:-1.5620, bg:"linear-gradient(135deg,#0d0d0d,#151515)" },
    { id:3, name:"Atelier 44",         type:"Boutique",     rating:4.8, reviews:74,  zone:"Hauts-Pavés",   lat:47.2300, lng:-1.5680, bg:"linear-gradient(135deg,#050505,#0b0b0b)" },
    { id:4, name:"Fitness Park",       type:"Sport",        rating:4.8, reviews:152, zone:"Île de Nantes", lat:47.2070, lng:-1.5490, bg:"linear-gradient(135deg,#111111,#1b1b1b)" },
    { id:5, name:"Le Barbier Nantais", type:"Barbier",      rating:4.9, reviews:63,  zone:"Saint-Félix",   lat:47.2240, lng:-1.5430, bg:"linear-gradient(135deg,#0c0c0c,#171717)" },
    { id:6, name:"Vertuose",           type:"Café",         rating:4.7, reviews:51,  zone:"St-Sébastien",  lat:47.1990, lng:-1.5440, bg:"linear-gradient(135deg,#111111,#1c1c1c)" },
    { id:7, name:"Brasserie La Marine",type:"Restaurant",   rating:4.6, reviews:89,  zone:"Bouffay",       lat:47.2160, lng:-1.5510, bg:"linear-gradient(135deg,#111111,#1b1b1b)" },
    { id:8, name:"Studio Lumière",     type:"Studio photo", rating:5.0, reviews:34,  zone:"Erdre",         lat:47.2360, lng:-1.5380, bg:"linear-gradient(135deg,#080808,#0f0f0f)" },
  ]},
  "Paris":     { lat:48.8566, lng:2.3522, zoom:13, data:[
    { id:9,  name:"Café de Flore",       type:"Café",       rating:4.7, reviews:312, zone:"Saint-Germain", lat:48.8540, lng:2.3330, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:10, name:"Merci Concept Store", type:"Boutique",   rating:4.8, reviews:178, zone:"Marais",        lat:48.8610, lng:2.3620, bg:"linear-gradient(135deg,#101010,#191919)" },
    { id:11, name:"Septime",             type:"Restaurant", rating:4.9, reviews:441, zone:"Bastille",      lat:48.8520, lng:2.3780, bg:"linear-gradient(135deg,#121212,#1c1c1c)" },
    { id:12, name:"Big Mamma",           type:"Restaurant", rating:4.8, reviews:623, zone:"République",    lat:48.8640, lng:2.3700, bg:"linear-gradient(135deg,#0e0e0e,#1a1a1a)" },
    { id:13, name:"Fitness Park Paris",  type:"Sport",      rating:4.6, reviews:204, zone:"Opéra",         lat:48.8710, lng:2.3330, bg:"linear-gradient(135deg,#111111,#1b1b1b)" },
  ]},
  "Lyon":      { lat:45.7640, lng:4.8357, zoom:14, data:[
    { id:14, name:"Bouchon Lyonnais",     type:"Restaurant",   rating:4.9, reviews:203, zone:"Presqu'île",  lat:45.7630, lng:4.8340, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:15, name:"Le Bar Savant",        type:"Bar",          rating:4.7, reviews:98,  zone:"Croix-Rousse",lat:45.7760, lng:4.8290, bg:"linear-gradient(135deg,#101010,#181818)" },
    { id:16, name:"Studio Confluences",   type:"Studio photo", rating:4.8, reviews:56,  zone:"Confluence",  lat:45.7450, lng:4.8200, bg:"linear-gradient(135deg,#050505,#0b0b0b)" },
    { id:17, name:"Marché Saint-Antoine", type:"Marché",       rating:4.9, reviews:344, zone:"Bellecour",   lat:45.7580, lng:4.8350, bg:"linear-gradient(135deg,#121212,#1c1c1c)" },
  ]},
  "Bordeaux":  { lat:44.8378, lng:-0.5792, zoom:14, data:[
    { id:18, name:"La Tupina",        type:"Restaurant", rating:4.9, reviews:287, zone:"Saint-Pierre", lat:44.8380, lng:-0.5700, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:19, name:"Vignobles & Chais",type:"Cave",       rating:4.8, reviews:134, zone:"Chartrons",    lat:44.8550, lng:-0.5810, bg:"linear-gradient(135deg,#080808,#0f0f0f)" },
    { id:20, name:"Fitness Club",     type:"Sport",      rating:4.7, reviews:91,  zone:"Mériadeck",    lat:44.8410, lng:-0.5830, bg:"linear-gradient(135deg,#111111,#1b1b1b)" },
  ]},
  "Marseille": { lat:43.2965, lng:5.3698, zoom:14, data:[
    { id:21, name:"Le Petit Nice",        type:"Restaurant",   rating:4.9, reviews:198, zone:"Endoume",    lat:43.2840, lng:5.3570, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:22, name:"La Caravelle",         type:"Bar",          rating:4.8, reviews:156, zone:"Vieux-Port", lat:43.2960, lng:5.3680, bg:"linear-gradient(135deg,#101010,#181818)" },
    { id:23, name:"Studio Méditerranée",  type:"Studio photo", rating:4.7, reviews:43,  zone:"Castellane", lat:43.2910, lng:5.3780, bg:"linear-gradient(135deg,#050505,#0b0b0b)" },
  ]},
  "Lille":     { lat:50.6292, lng:3.0573, zoom:14, data:[
    { id:24, name:"Estaminet Gantois", type:"Restaurant", rating:4.8, reviews:167, zone:"Vieux-Lille", lat:50.6330, lng:3.0620, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:25, name:"Meert",             type:"Pâtisserie", rating:4.9, reviews:312, zone:"Centre",      lat:50.6360, lng:3.0630, bg:"linear-gradient(135deg,#101010,#181818)" },
  ]},
  "Toulouse":  { lat:43.6047, lng:1.4442, zoom:14, data:[
    { id:26, name:"Brasserie Flo", type:"Restaurant",   rating:4.7, reviews:144, zone:"Capitole",      lat:43.6040, lng:1.4430, bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { id:27, name:"Studio Rose",   type:"Studio photo", rating:4.9, reviews:67,  zone:"Saint-Cyprien", lat:43.5990, lng:1.4350, bg:"linear-gradient(135deg,#050505,#0b0b0b)" },
    { id:28, name:"Gym Toulouse",  type:"Sport",        rating:4.6, reviews:88,  zone:"Rangueil",      lat:43.5800, lng:1.4600, bg:"linear-gradient(135deg,#111111,#1b1b1b)" },
  ]},
};

export const ALL_CITIES = Object.keys(CITIES);

// ─── CREATOR PROFILE (Yanis G.) ──────────────────────────────────────────────
export const CREATOR_PROFILE = {
  name: "Yanis G.", initials: "YG", role: "Vidéaste · Monteur",
  city: "Lyon", rating: 4.9, reviews: 176, projects: 51, satisfaction: 98, years: 3,
  price: "450€", delivery: "5–7 jours",
  bio: "Vidéaste & monteur freelance spécialisé dans les contenus de marque pour commerces locaux et restaurants. Je transforme votre identité en images qui marquent. Équipement cinéma, rendu premium, livraison rapide.",
  tags: ["Sony FX3","Drone DJI","After Effects","Reels Instagram","Brand Film","Motion Design"],
  skills: [
    { label:"Prise de vue vidéo", pct:97 },
    { label:"Montage", pct:94 },
    { label:"Motion Design", pct:78 },
    { label:"Étalonnage couleur", pct:90 },
    { label:"Drone", pct:85 },
    { label:"Photographie", pct:72 },
  ],
  portfolio: [
    { type:"Vidéo", cat:"Brand Film", title:"Campagne Big Mamma",    meta:"Restaurant · Lyon",    bg:"linear-gradient(135deg,#0c0c0c,#1d1d1d)", wide:true  },
    { type:"Photo", cat:"Photo",      title:"Portrait ambiance",      meta:"Studio · Lyon",        bg:"linear-gradient(135deg,#050505,#0e0e0e)", wide:false },
    { type:"Vidéo", cat:"Reels",      title:"Reel Fitness Park",      meta:"Sport · Nantes",       bg:"linear-gradient(135deg,#0f0f0f,#1a1a1a)", wide:false },
    { type:"Photo", cat:"Photo",      title:"Cuisine gastronomique",  meta:"Restaurant · Paris",   bg:"linear-gradient(135deg,#111111,#1d1d1d)", wide:false },
    { type:"Vidéo", cat:"Reels",      title:"Reel Poke House",        meta:"Restauration · Lyon",  bg:"linear-gradient(135deg,#101010,#1c1c1c)", wide:false },
    { type:"Photo", cat:"Photo",      title:"Devanture boutique",     meta:"Retail · Bordeaux",    bg:"linear-gradient(135deg,#090909,#111111)", wide:true  },
    { type:"Vidéo", cat:"Brand Film", title:"Brand film L'Atelier",   meta:"Artisanat · Nantes",   bg:"linear-gradient(135deg,#131313,#222222)", wide:false },
    { type:"Photo", cat:"Photo",      title:"Plats signature",        meta:"Restaurant · Lyon",    bg:"linear-gradient(135deg,#0b0b0b,#151515)", wide:false },
    { type:"Vidéo", cat:"Brand Film", title:"Spot pub Maison G.",     meta:"Lifestyle · Paris",    bg:"linear-gradient(135deg,#0c0c0c,#141414)", wide:false },
  ],
  experiences: [
    { icon:"🎬", company:"Freelance — Kreavo", role:"Vidéaste & Monteur indépendant", period:"2022 → Aujourd'hui", duration:"3 ans", desc:"Production de contenus vidéo pour +40 commerces locaux en France.", tags:["Brand Film","Reels","Motion Design","Étalonnage"] },
    { icon:"📺", company:"Studio Cinéma Lyon", role:"Assistant caméra", period:"2020 → 2022", duration:"2 ans", desc:"Participation à des tournages publicitaires et institutionnels.", tags:["Arri Alexa","Publicité","Script"] },
    { icon:"🎓", company:"ESRA Lyon", role:"Bachelor Cinéma & Audiovisuel", period:"2017 → 2020", duration:"Diplômé", desc:"Formation complète en réalisation, image et post-production. Mention Bien.", tags:["Réalisation","Image","Post-prod"] },
    { icon:"✈️", company:"Auto-production", role:"Documentaire de voyage — 12 pays", period:"2019", duration:"Personnel", desc:"Projet personnel de 6 mois, 300k vues sur YouTube.", tags:["Documentaire","Solo","YouTube"] },
  ],
  reviews: [
    { name:"Sophie M.",  company:"Big Mamma Lyon",       stars:5, av:"SM", col:"#111111", text:"Yanis est exceptionnel. Les reels ont généré +40% d'engagement sur notre Instagram.", date:"Il y a 2 semaines" },
    { name:"Thomas B.",  company:"Fitness Park Nantes",  stars:5, av:"TB", col:"#101010", text:"Ultra pro, ponctuel, créatif. Le brand film est maintenant notre vitrine principale.", date:"Il y a 1 mois" },
    { name:"Inès L.",    company:"L'Atelier Bordeaux",   stars:5, av:"IL", col:"#090909", text:"3 collaborations. À chaque fois le résultat dépasse nos attentes.", date:"Il y a 2 mois" },
    { name:"Marc D.",    company:"Poke House Lyon",      stars:4, av:"MD", col:"#0f0f0f", text:"Très bon travail. Résultat final impeccable. Je recommande.", date:"Il y a 3 mois" },
  ],
};

// ─── MERCHANT PROFILE (Le Voyage à Nantes) ───────────────────────────────────
export const MERCHANT_PROFILE = {
  name: "Le Voyage à Nantes", type: "Restaurant gastronomique · Bistrot moderne",
  city: "Centre-ville, Nantes", rating: 4.9, googleReviews: 128,
  engagement: "+127%", views: "34k", projects: 8, creatorsCount: 3,
  desc: "Cuisine du marché revisitée dans un cadre chaleureux au cœur de Nantes. Produits locaux, carte courte qui change chaque semaine, vins naturels.",
  tags: ["Cuisine du marché","Vins naturels","Terrasse","Réservation en ligne","Menu 35€"],
  aaStats: [
    { label:"Abonnés Instagram",    before:"1 240",  after:"3 180",  pct:74, change:"+156%", up:true  },
    { label:"Engagement moyen",     before:"1.8%",   after:"4.1%",   pct:82, change:"+128%", up:true  },
    { label:"Vues / publication",   before:"420",    after:"1 950",  pct:88, change:"+364%", up:true  },
    { label:"Réservations / mois",  before:"180",    after:"312",    pct:70, change:"+73%",  up:true  },
    { label:"Note Google",          before:"4.3★",   after:"4.9★",   pct:90, change:"+0.6★", up:true  },
    { label:"CA mensuel",           before:"24 k€",  after:"38 k€",  pct:65, change:"+58%",  up:true  },
  ],
  content: [
    { type:"Vidéo", cat:"Reels",  title:"Reel ambiance soirée",   meta:"Léo D. · 12k vues",  bg:"linear-gradient(135deg,#0c0c0c,#181818)" },
    { type:"Photo", cat:"Photo",  title:"Entrée signature",        meta:"Manon B. · 890 likes",bg:"linear-gradient(135deg,#101010,#1c1c1c)" },
    { type:"Photo", cat:"Photo",  title:"Salle principale",        meta:"Manon B. · 654 likes",bg:"linear-gradient(135deg,#080808,#0f0f0f)" },
    { type:"Vidéo", cat:"Reels",  title:"Reel chef en cuisine",    meta:"Léo D. · 8.4k vues", bg:"linear-gradient(135deg,#0d0d0d,#151515)" },
    { type:"Vidéo", cat:"Vidéo",  title:"Brand film printemps",    meta:"Léo D. · 34k vues",  bg:"linear-gradient(135deg,#111111,#1d1d1d)" },
    { type:"Photo", cat:"Photo",  title:"Plat du moment",          meta:"Manon B. · 1.2k likes",bg:"linear-gradient(135deg,#050505,#0b0b0b)" },
    { type:"Photo", cat:"Photo",  title:"Vue aérienne terrasse",   meta:"Theo V. · 980 likes", bg:"linear-gradient(135deg,#0f0f0f,#171717)" },
    { type:"Vidéo", cat:"Reels",  title:"Reel desserts",           meta:"Léo D. · 6.1k vues", bg:"linear-gradient(135deg,#0b0b0b,#151515)" },
  ],
  reviews: [
    { name:"Camille R.", sub:"Cliente fidèle",       stars:5, av:"CR", col:"#111111", text:"Une expérience visuelle et gustative incomparable. Les photos sur Instagram m'ont donné envie de venir.", tag:"Via Instagram Kreavo", date:"Il y a 3 jours" },
    { name:"Thomas B.",  sub:"Critique gastronomique",stars:5, av:"TB", col:"#101010", text:"Le Voyage à Nantes a réussi quelque chose de rare : une identité visuelle en ligne aussi forte que l'expérience en salle.", tag:"Via Google", date:"Il y a 1 semaine" },
    { name:"Sophie M.",  sub:"Blogueuse food",        stars:5, av:"SM", col:"#0f0f0f", text:"Réservé après avoir vu leur reel sur Instagram. Ambiance parfaite, cuisine créative, service aux petits soins.", tag:"Via Instagram", date:"Il y a 2 semaines" },
    { name:"Marc D.",    sub:"Client",                stars:4, av:"MD", col:"#090909", text:"Très bonne adresse. La qualité des photos sur leurs réseaux est impressionnante.", tag:"Via Google", date:"Il y a 1 mois" },
  ],
};
