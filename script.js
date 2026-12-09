/* Logos : déposer les fichiers dans assets/logos/ */
const LOGOS = [
  { nom: "Légion Antifasciste Niçoise", src: "assets/logos/legion.png" },
  { nom: "Nissa Antifa", src: "assets/logos/nissa-antifa.jpg" },
  { nom: "Nice Résistante", src: "assets/logos/nice-resistante.jpg" },
  { nom: "Jeunesses Antifas", src: "assets/logos/jeunesses-antifas.jpg" },
  { nom: "IndignonsNous06", src: "assets/logos/indignonsnous06.jpg" },
];

/* Sources : id → libellé. Ajouter "url" pour rendre la source cliquable. */
const S = {};
[
  [
    "lm05",
    "Le Monde",
    "30/12/2005",
    "https://www.lemonde.fr/societe/article/2005/12/30/une-soupe-au-porc-pour-les-sans-abri-cree-la-polemique-a-nice_725765_3224.html",
  ],
  [
    "hu05",
    "L'Humanité",
    "23/12/2005",
    "https://www.humanite.fr/societe/extreme-droite/a-nice-la-tres-mauvaise-soupe-du-bloc-identitaire",
  ],
  [
    "nmv08",
    "Nice MaVille",
    "23/03/2008",
    "https://nice.maville.com/actu/actudet_--Nice-Rixe-huit-mois-avec-sursis-pour-le-sympathisant-FN-tres-bien-arme_loc-587726_actu.Htm",
  ],
  [
    "tf14",
    "TF1",
    "04/10/2016",
    "https://www.tf1info.fr/justice-faits-divers/prison-ferme-pour-l-elu-fn-philippe-vardon-apres-une-rixe-a-frejus-en-2014-2005983.html",
  ],
  [
    "nm18",
    "Nice Matin",
    "26/04/2018",
    "https://www.nicematin.com/faits-divers/l-adorateur-nicois-du-3e-reich-interpelle-arme-comme-un-porte-avions-sur-la-prom-226135",
  ],
  [
    "nm20",
    "Nice Matin",
    "02/09/2020",
    "https://www.nicematin.com/faits-divers/un-commando-d-extreme-droite-a-l-origine-de-la-violente-agression-sur-un-campus-de-nice-565139",
  ],
  [
    "nm21",
    "Nice Matin",
    "04/12/2021",
    "https://www.nicematin.com/faits-divers/des-jeunes-communistes-agresses-par-des-neonazis-en-marge-d-une-manifestation-a-nice-731338",
  ],
  [
    "nm23a",
    "Nice Matin",
    "24/02/2023",
    "https://www.nicematin.com/faits-de-societe/fight-club-a-nice-des-jeunes-lies-a-l-ultra-droite-investissent-les-arenes-de-cimiez-pour-des-combats-sauvages-830407",
  ],
  [
    "nm23b",
    "Nice Matin",
    "29/03/2023",
    "https://www.nicematin.com/societe/social/plaintes-temoignages-accusations-on-en-sait-plus-sur-la-bagarre-entre-extreme-gauche-et-extreme-droite-lors-du-blocus-du-campus-carlone-a-nice-837738"
  ],
  [
    "nm25a",
    "Nice Matin",
    "02/05/2025",
    "https://www.nicematin.com/societe/vie-locale/par-cette-manifestation-on-vient-reprendre-nos-places-nos-rues-les-jeunes-identitaires-a-visage-decouvert-pour-la-premiere-fois-devant-la-statue-jeanne-d-arc-a-nice-984163"
  ],
  [
    "nm25c",
    "Nice Matin",
    "29/12/2025",
    "https://www.nicematin.com/faits-divers/violemment-agresses-en-pleine-nuit-par-une-bande-cagoulee-dans-le-vieux-nice-ils-temoignent-les-insultes-racistes-font-encore-plus-mal-que-les-coups-10662602"
  ],
  [
    "nm26a",
    "Nice Matin",
    "04/05/2026",
    "https://www.nicematin.com/societe/justice/les-deux-jeunes-militants-d-extreme-droite-interpelles-pour-violenes-en-marge-d-un-rassemblement-antifasciste-a-nice-finalement-juges-en-juillet-10679323"
  ],
  [
    "mou28",
    "Le Mouais",
    "28/03/2026",
    "https://mouais.org/election-ciotti-agression-fasciste-nice/"
  ],
  [
    "flag",
    "Communiqué de FLAG!",
    "26/05/2026",
    "https://www.instagram.com/p/DYyyVTmDKOF"
  ],
  [
    "so26",
    "Sud Ouest",
    "30/04/2026",
    "https://www.sudouest.fr/faits-divers/deux-jeunes-de-l-ultradroite-interpelles-pour-des-violences-a-nice-un-poing-americain-et-des-objets-nazis-retrouves-chez-eux-28885264.php"
  ],
  [
    "nm26b",
    "Nice Matin",
    "04/07/2026",
    "https://www.nicematin.com/societe/justice/violences-en-marge-d-une-manifestation-antifasciste-a-nice-deux-jeunes-consideres-comme-des-sympathisants-de-l-ultradroite-condamnes-10687983"
  ],
  [
    "nm23m",
    "Nice Matin",
    "23/03/2026",
    "https://www.nicematin.com/faits-divers/apres-la-manifestation-lancee-par-la-cgt-spectacle-06-des-sympathisants-agresses-par-des-individus-cagoules-a-nice-10674068"
  ],
  [
    "ac23m",
    "Actu.fr",
    "https://actu.fr/provence-alpes-cote-d-azur/nice_06088/violente-agression-dans-les-ruelles-du-vieux-nice-ce-que-l-on-sait-de-l-enquete_64051880.html"
  ],
  [
    "tf26",
    "TF1",
    "27/10/2026",
    "https://www.tf1info.fr/justice-faits-divers/violences-de-l-ultradroite-a-nice-au-tribunal-les-10-prevenus-nient-avoir-participe-aux-affrontements-du-24-octobre-2472349.html"
  ],
  [
    "hu26",
    "L'Humanité",
    "25/11/2026",
    "https://www.youtube.com/shorts/PFEU2IQia-s"
  ],
  [
    "20m",
    "20 Minutes",
    "30/10/2026",
    "https://www.20minutes.fr/societe/4258939-20261030-militant-ultradroite-revendique-liens-entre-milice-police-lors-manif-24-octobre-nice"
  ],
  [
    "med",
    "Médiapart",
    "30/10/2026",
    "https://www.mediapart.fr/journal/france/301026/nice-le-24-octobre-l-extreme-droite-frappe-les-policiers-regardent"
  ],
  [
    "nm26c",
    "Nice Matin",
    "13/11/2026",
    "https://www.nicematin.com/faits-divers/une-enquete-ouverte-apres-une-agression-denoncee-comme-raciste-dans-le-vieux-nice-10759137"
  ],
  [
    "casu",
    "Vidéo diffusée en privé par @casuals_france",
  ],
  [
    "nr14",
    "Communiqué de Nice Résistante",
    "04/12/2026",
    "https://instagram.com/p/DgihB-OEa7g"
  ],
  [
    "na01",
    "Communiqué de Nissa Antifa",
    "01/07/2026",
    "https://www.instagram.com/p/DaQ2_HHE82i"
  ],
  [
    "nr14",
    "Communiqué de Nice Résistante",
    "04/12/2026",
    "https://instagram.com/p/DgihB-OEa7g"
  ],
  [
    "nmLGBT",
    "Nice Matin",
    "28/11/2026",
    "https://www.nicematin.com/faits-divers/face-a-des-intimidations-inacceptables-eric-ciotti-fait-intervenir-la-police-pour-securiser-le-centre-lgbt-de-nice-10769829"
  ],
  [
    "libLGBT",
    "Libération",
    "28/11/2026",
    "https://www.liberation.fr/societe/le-centre-lgbt-de-nice-victime-dintimidations-de-la-part-du-groupuscule-dextreme-droite-aquila-popularis-20261201_S3Q5IH63RVDPHGCCV22ZOONNME/"
  ],
  [
    "lib2005",
    "Libération",
    "04/05/2005",
    "https://www.liberation.fr/societe/2005/05/04/enquete-sur-la-face-cachee-des-jeunesses-identitaires_518619/"
  ],
  [
    "sp1543",
    "Street Press",
    "08/02/2022",
    "https://www.streetpress.com/1644259006-club-1543-bistrot-prefere-extreme-droite-nicoise/"
  ],
  [
    "temo",
    "Témoignage direct à l'Ousservatori"
  ]
].forEach(([id, l, d, u]) => {
  const isUrl = (value) =>
    typeof value === "string" && /^https?:\/\//i.test(value);
  S[id] = {
    label: l,
    date: isUrl(d) ? "" : d,
    url: u || (isUrl(d) ? d : ""),
  };
});

/* Événements. Tags disponibles : violence, judiciaire, menaces, administratif */
const EVENTS = [
  {
    d: "2005-12-28",
    t: ["violence"],
    x: "Distribution de « soupes identitaires » au porc dans le Vieux-Nice et sur le Port par l'association Soulidarietà, proche du Bloc Identitaire, et par les Jeunesses identitaires proches de Philippe Vardon.",
    s: ["lm05", "hu05"],
    media: [],
  },
  {
    d: "2008-02-25",
    t: ["violence"],
    x: "Rixe devant le local Lou Bastioun entre militants du FN, dont Alexis Issaurat, et Identitaires, dont Philippe Vardon.",
    s: ["nmv08"],
    media: [],
  },
  {
    d: "2014-03-30",
    t: ["violence"],
    x: "Rixe à Fréjus entre Philippe Vardon et trois personnes racisées.",
    s: ["tf14"],
    media: [],
  },
  {
    d: "2018-04-25",
    t: ["judiciaire"],
    x: "Alexis Issaurat est arrêté armé sur la Promenade des Anglais.",
    s: ["nm18"],
    media: [],
  },
  {
    d: "2020-09-01",
    t: ["violence"],
    x: "Attaque d'un stand antifasciste et agression des membres de Solidaires Étudiant.e.s sur le parvis du campus Carlone, revendiquée par la page Facebook Ouest Casual.",
    s: ["nm20"],
    media: [],
  },
  {
    d: "2021-11-27",
    t: ["violence"],
    x: "Une dizaine de membres du groupuscule Zoulou Nice agressent de jeunes communistes devant Nicétoile, en marge d'une manifestation NousToutes contre les violences faites aux femmes.",
    s: ["nm21"],
    media: [],
  },
  {
    d: "2023-02-24",
    t: ["violence"],
    x: "Aquila Popularis, créé par d'anciens Zoulous, participe à un fight club clandestin aux arènes de Cimiez. On y voit des tatouages nazis et des t-shirts « Defend Nissa », calqués sur le slogan « Defend Europe » de Génération Identitaire.",
    s: ["nm23a"],
    media: [],
  },
  {
    d: "2023-03-28",
    t: ["violence"],
    x: "Affrontement violent lors d'une tentative de déblocage du campus Carlone par des militants d'UNI, de Génération Z et d'anciens Zoulous. Marvin M. est l'un des agresseurs identifiés.",
    s: ["nm23b"],
    media: [],
  },
  {
    d: "2025-12-13",
    t: ["violence"],
    x: "Agression de cinq jeunes hommes racisés par une quinzaine d'individus, à la suite de la soirée des trois ans d'Aquila Popularis.",
    s: ["nm25c"],
    media: [],
  },
  {
    d: "2026-02-01",
    t: ["violence"],
    x: "Agression raciste d'un homme par un petit groupe dans le Vieux-Nice. Paul P. sera identifié comme l'un des agresseurs.",
    s: ["nm26a"],
    media: [],
  },
  {
    d: "2026-02-05",
    t: ["violence"],
    x: "Des étudiants qui tractaient sur le campus Carlone pendant les élections étudiantes sont attaqués par un groupe de la Cocarde Étudiante.",
    s: ["na01"],
    media: [],
  },
  {
    d: "2026-03-14",
    t: ["violence"],
    x: "Passage à tabac de deux personnes dans le Vieux-Nice par Paul P. et deux autres jeunes hommes.",
    s: [],
    media: [
        {
            "type": "video",
            "src": "assets/media/14mars26.mp4",
            "caption": "Diffusé par Le Mouais sur Twitter"
        }
    ],
  },
  {
    d: "2026-03-23",
    t: ["violence"],
    x: "Deux jeunes manifestant.e.s sont agressés par une dizaine d'individus près de la place Saint-François, après un rassemblement contre l'extrême droite, au lendemain de l'élection d'Éric Ciotti. Seconde agression plus tard dans la soirée au Subway du boulevard Jean-Jaurès, par un petit groupe d'Aquila Popularis. Les victimes disent avoir reconnu Paul P. dans les environs, un couteau sur lui.",
    s: ["mou28", "nm23m", "ac23m", "nm26a"],
    media: [
      {
        type: "video",
        src: "assets/media/23mars26.mp4",
      },
    ],
  },
  {
    d: "2026-05-01",
    t: ["administratif"],
    x: "Manifestation en l'honneur de Jeanne d'Arc organisée par Aquila Popularis autour de la statue équestre, filmée par Nice Matin.",
    s: ["nm25a"],
    media: [],
  },
  {
    d: "2026-05-17",
    t: ["violence"],
    x: "Coups et jets de pierre par un groupe organisé sur une personne transgenre à Riquier, à la suite de la Marche des Fiertés.",
    s: ["flag"],
    media: [],
  },
  {
    d: "2026-07-03",
    t: ["judiciaire"],
    x: "Paul P. et Marvin M. sont condamnés par le tribunal correctionnel de Nice à 18 mois de prison, dont 9 avec sursis et 9 ferme aménagés sous bracelet électronique. Des stickers et du matériel d'Aquila Popularis, un poing américain, une matraque télescopique, des munitions et des objets nazis ont été retrouvés chez eux.",
    s: ["so26", "nm26b"],
    media: [],
  },
  {
    d: "2026-10-24",
    t: ["violence", "judiciaire"],
    x: "Attaque de la manifestation contre la vie chère par une centaine de personnes assimilées à l'ultranationalisme. Plusieurs saluts nazis sont filmés par la presse, 11 personnes sont interpellées avec des armes.",
    s: ["tf26", "hu26", "20m", "med"],
    media: [
      {
        type: "video",
        src: "assets/media/24oct26.mp4",
        caption: "Diffusé par Thomas Portes sur Twitter",
      },
      {
        type: "video",
        src: "assets/media/24oct26-2.mp4",
        caption: "Diffusé par Burnous Man sur Twitter"
      },
      {
        type: "video",
        src: "assets/media/24oct26-3.mp4",
        caption: "Diffusé par Olivier Salerno sur Twitter"
      }
    ],
  },
  {
    d: "2026-11-10",
    t: ["violence"],
    x: "Place du Palais-de-Justice, deux jeunes hommes racisés sont agressés par une quinzaine d'individus : l'un est roué de coups, des insultes racistes sont proférées et des saluts nazis effectués.",
    s: ["nm26c"],
    media: [
      {
        "type": "video",
        "src": "assets/media/10nov26.mp4",
        "caption": "Diffusé par NoahDécrypte sur TikTok"
      }
    ],
  },
  {
    d: "2026-11-11",
    t: ["violence"],
    x: "Guet-apens tendu par une quinzaine d'hommes à un militant antifasciste sur le boulevard Jean-Baptiste Vérany. Ils le forcent à dire « Nice est nationaliste, Nice est fasciste » et à faire un salut nazi dans une vidéo publiée par Gruppa Nissarda sur Instagram.",
    s: ["casu"],
    media: [],
  },
  {
    d: "2026-11-14",
    t: ["violence"],
    x: "Attaque de 4 personnes racisées par une dizaine d'hommes sur la terrasse du bar l'Akathor, sur le cours Saleya, à coups de chaises.",
    s: ["nr14"],
    media: [],
  },
  {
    d: "2026-11-27",
    t: ["violence"],
    x: "Agression d'un militant antifasciste mineur près du Novotel du Palais des Expositions, en réponse à des vidéos qu'il avait diffusées à visage découvert sur TikTok.",
    s: ["temo"],
    media: [],
  },
    {
    d: "2026-11-27",
    t: ["menaces"],
    x: "Menaces et tentative d'agression sur la terrasse de l'Akathor envers un petit groupe ayant décollé un sticker raciste.",
    s: ["nr14"],
    media: [],
  },
  {
    d: "2026-11-28",
    t: ["menaces"],
    x: "Intimidation du centre LGBTQIA+ près de l'avenue de la République, à la suite d'une conférence d'Aquila Popularis.",
    s: ["libLGBT", "nmLGBT"],
    media: [],
  },
  {
    d: "2026-02-12",
    t: ["violence"],
    x: "Agression d'un jeune homme racisé par deux individus dans une ruelle du vieux Nice, ensuite défendu par ses camarades.",
    s: ["temo"],
    media: [
        {
            "type": "video",
            "src": "assets/media/12fev26.mp4"
        }
    ],
  },
  {
    d: "2005-04-30",
    t: ["violence"],
    x: "Agression d'un homme racisé par une quinzaine de membres des Jeunesses Identitaires armés dans une ruelle du vieux Nice.",
    s: ["lib2005"],
    media: [],
  },
  {
    d: "2020-06",
    t: ["violence"],
    x: "Agression d'un groupe de militants lié aux Gilets Jaunes dans un bar du vieux Nice.",
    s: ["sp1543"],
    media: [],
  },
  {
    d: "2020-09",
    t: ["violence"],
    x: "Agression d'un militant antifasciste seul devant chez lui.",
    s: ["sp1543"],
    media: [],
  },
  {
    d: "2026-12-06",
    t: ["menaces"],
    x: "Doxxing et intimidation de deux militants antifascistes par un compte Instagram et Tiktok se revendiquant d'Aquila Popularis.",
    s: ["temo"],
    media: [],
  },
  {
    d: "2026-10-17",
    t: ["violence"],
    x: "Rassemblement d'une trentaine d'invidus masqués rue Pertinax, scandant 'Europe, Jeunesse, Révolution !' en faisant des saluts nazis. Plus tard dans l'après-midi, passage à tabac par ce groupe d'un militant portant un drapeau palestinien au coeur de la manifestation, sur l'avenue Jean-Médecin.",
    s: ["temo"],
    media: [
      {
        "type": "video",
        "src": "assets/media/17oct26.mp4",
        "caption": "Diffusé par Thomas Portes sur Twitter"
      },
      {
        "type": "image",
        "src": "assets/media/17oct26.jpg",
        "caption": "Rassemblement du groupe violent vers 15:20"
      }
    ],
  },
].sort((a, b) => b.d.localeCompare(a.d));

/* Collectifs : [nom, description, fichier photo dans assets/collectifs/] */
const ORGS = [
  [
    "Zoulous Nice",
    "Groupe nationaliste-révolutionnaire et néonazi violent : dégradations, tags nazis et attaques entre 2020 et 2022.",
    "zoulous.jpg",
  ],
  [
    "Aquila Popularis",
    "Collectif nationaliste-révolutionnaire (conférences, banquets, rassemblements) violent et ouvertement raciste. Constitué en partie d'anciens Zoulous.",
    "aquila-popularis.jpg",
  ],
[
    "Gruppa Nissarda",
    "Groupe ouvertement néonazi violent, menant des ratonnades et des guet-apens. Très proche d'Aquila, les collectifs partagent un grand nombre de militants.",
    "gruppa-nissarda.png",
  ],
[
    "Banda Segurana",
    "Nouveau nom des identitaires Niçois, succédant à Nissa Rebela entre 2010 et environ 2020.",
    "banda-segurana.png"
  ],
  [
    "Génération Identitaire",
    "Groupe d'actions contre l'immigration dans les Alpes et à la frontière italienne, dissous le 3 mars 2021.",
    "generation-identitaire.webp",
  ],
  [
    "Nissa Rebela",
    "Antenne locale du réseau identitaire dans les années 2000 à 2010, dirigée par Philippe Vardon, issu d'Unité radicale (dissoute en 2002).",
    "nissa-rebela.jpg",
  ],
  [
    "Union et Défense de la Jeunesse (UDJ)",
    "Nouveau nom du Groupe Union Défense (GUD), groupuscule fasciste et violent à portée nationale organisant notamment le Comité du 9 Mai, après sa dissolution en 2024.",
    "udj.jpg",
  ],
  [
    "Cocarde Étudiante",
    "Groupuscule estudantin d'extrême droite implanté dans la région.",
    "cocarde.png",
  ],
  [
    "Action Française",
    "Mouvement royaliste national, dont la section locale est rattachée à la Fédération royaliste de Provence.",
    "action-francaise.jpg",
  ],
  ["UNI", "Syndicat étudiant d'extrême droite, proche de Némésis.", "uni.jpg"],
  ["Génération Z", "Jeunesse soutenant Éric Zemmour.", "generation-z.jpg"],
  [
    "Brigade Sud",
    "Principal groupe d'ultras de l'OGC Nice (renommé en Populaire Sud après une dissolution). Officiellement apolitique, mais systématiquement associé à l'extrême droite violente.",
    "nice-populaire-sud.webp",
  ],
  [
    "Front National (RN)",
    "Parti fondé par d'anciens néonazis et Waffen-SS, fortement implanté à Nice. Renommé Rassemblement National en 2018.",
    "fn-rn.jpg",
  ],
  [
    "Nissa Skinhead",
    "Skinheads néonazis niçois des années 2000, très proches du Front National.",
    "nissa-skinhead.jpg",
  ],
  [
    "Nicea",
    "Nom souvent utilisé dans des vidéos de violences liées à l'extrême-droite Niçoise.",
    "nice-active-club.jpg",
  ],
  [
    "Nice Active Club",
    "Fight club suprémaciste blanc.",
    "nice-active-club.jpg",
  ]
];
/* Lieux : [nom, description, fichier photo dans assets/collectifs/] */
const PLACES = [
  [
    "Lou Barri",
    "Local d'Aquila Popularis, ouvert en 2026, disposant de deux étages et de stocks importants de matériel militant.",
    "lou-barri.jpg",
  ],
  [
    "The Sailor's Pub",
    "Bar du Vieux-Nice, lieu de rassemblement régulier des fascistes Niçois.",
    "sailors-pub.jpg",
  ],
  [
    "Chapelle de la Visitation",
    "Lieu de culte traditionaliste, décrit comme intégré aux réseaux fascistes locaux.",
    "visitation.jpg",
  ],
  [
    "Statue de Jeanne d'Arc de Missor",
    "Devant l'église Sainte-Jeanne-d'Arc. Son esplanade accueille des rassemblements identitaires depuis 2024.",
    "jeanne-darc.jpg",
  ],
  [
    "Église Sainte Rita",
    "Aussi appellée Église de l'Annonciation ou Chapelle Saint Jaume, elle est fréquentée par plusieurs membres de collectifs violents.",
    "annonciation.jpg",
  ],
  [
    "La Maïoun",
    "Premier local de Nissa Rebela et du Bloc Identitaire situé au 6 rue Ribotti, ouvert entre avril 2004 et juin 2010.",
    "maioun.jpg",
  ],
  [
    "Lou Bastioun",
    "Successeur de La Maïoun et situé juste en face (9 rue Ribotti), ce local disposait d'une grande surface de 130 m².",
    "lou-bastioun.jpg",
  ],
  [
    "Club 15.43",
    "Nouvelle identité du local Lou Bastioun à partir de 2018, transformé en bar associatif. Fermé définitivement en 2025.",
    "15-43.jpg",
  ],
  [
    "Nikaïa Gymnasium",
    "Salle de boxe située dans l'arrière-salle du club 15.43, fréquentée notamment par les Zoulous et Banda Segurana.",
    "nikaia-gymnasium.jpg",
  ]
];

const $ = (id) => document.getElementById(id);
const el = (tag, attrs = {}, kids = []) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs))
    k === "text" ? (n.textContent = v) : n.setAttribute(k, v);
  [].concat(kids).forEach((c) => n.append(c));
  return n;
};
const fmt = (iso) => {
  const [year, month, day] = iso.split("-");
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1, day ? Number(day) : 1);
  if (!day) {
    return date.toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
  }
  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};
const photo = (src, alt) => {
  const img = el("img", { class: "slot", src, alt, loading: "lazy" });
  img.onerror = () =>
    img.replaceWith(el("div", { class: "slot ph", text: "PHOTO À AJOUTER" }));
  return img;
};

LOGOS.forEach((l) => {
  const img = el("img", { src: l.src, alt: l.nom });
  img.onerror = () => img.replaceWith(el("div", { class: "ph", text: "LOGO" }));
  $("logos").append(el("figure", {}, [img]));
});

/* Chronologie, du plus récent au plus ancien */
const tl = $("timeline"),
  items = [];
let lastYear = `${new Date().getFullYear()}`;
function showFor(ev, li) {
  items.forEach((i) => i.removeAttribute("aria-current"));
  li.setAttribute("aria-current", "true");
  const m = $("media");
  m.replaceChildren();
  if (!ev.media.length)
    m.append(
      el("div", { class: "todo", text: "Aucun média pour cet événement." }),
    );
  ev.media.forEach((x) => {
    let node;
    if (x.type === "video") node = el("video", { src: x.src, controls: "" });
    else if (x.type === "embed")
      node = el("iframe", {
        src: x.src,
        allowfullscreen: "",
        loading: "lazy",
        title: x.caption || "Vidéo",
      });
    else
      node = el("img", { src: x.src, alt: x.caption || "", loading: "lazy" });
    m.append(
      el("figure", {}, [node, el("figcaption", { text: x.caption || "" })]),
    );
  });
  const box = $("sources");
  box.replaceChildren();
  if (!ev.s.length) {
    box.append(
      el("p", {
        class: "empty",
        text: "Pas de source publique listée pour cet événement.",
      }),
    );
    return;
  }
  const ul = el("ul");
  ev.s.forEach((id) => {
    const s = S[id];
    const name = s.url
      ? el("a", {
          href: s.url,
          target: "_blank",
          rel: "noopener noreferrer",
          text: s.label,
        })
      : el("span", { text: s.label });
    ul.append(
      el("li", {}, [name, ...(s.date ? [el("small", { text: s.date })] : [])]),
    );
  });
  box.append(ul);
}
EVENTS.forEach((ev) => {
  const y = ev.d.slice(0, 4);
  if (y !== lastYear) {
    tl.append(el("li", { class: "year", text: y }));
    lastYear = y;
  }
  const tags = el(
    "div",
    { class: "event-tags" },
    ev.t.map((tag) => el("span", { class: `event-tag tag-${tag}`, text: tag })),
  );
  const dateRow = el("div", { class: "date-row" }, [
    el("div", { class: "date", text: fmt(ev.d) }),
    tags,
  ]);
  const li = el("li", { tabindex: "0", "data-year": y }, [
    dateRow,
    el("p", { text: ev.x }),
  ]);
  li.addEventListener("click", () => showFor(ev, li));
  li.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      li.click();
    }
  });
  items.push(li);
  tl.append(li);
});
showFor(EVENTS[0], items[0]);

[
  ["Tout", () => true],
  ["2026", (y) => y === "2026"],
  ["2020-2025", (y) => y >= "2020" && y < "2026"],
  ["Avant 2020", (y) => y < "2020"],
].forEach(([label, fn], i) => {
  const b = el("button", {
    type: "button",
    text: label,
    "aria-pressed": i === 0,
  });
  b.addEventListener("click", () => {
    [...$("filters").children].forEach((c) =>
      c.setAttribute("aria-pressed", "false"),
    );
    b.setAttribute("aria-pressed", "true");
    [...tl.children].forEach((li) => {
      li.hidden = !fn(
        li.classList.contains("year") ? li.textContent : li.dataset.year,
      );
    });
  });
  $("filters").append(b);
});

/* Navigation en pages isolées */
const PAGE_IDS = [
  "collectifs",
  "lieux",
  "chronologie",
  "temoigner",
];

function showPage(id) {
  const activeId = PAGE_IDS.includes(id) ? id : "chronologie";
  PAGE_IDS.forEach((pageId) => {
    const section = $(pageId);
    const active = pageId === activeId;
    section.hidden = !active;
  });
  document.querySelectorAll("nav a").forEach((link) => {
    const active = link.hash === `#${activeId}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll('nav a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const id = link.hash.slice(1);
    history.pushState(null, "", `#${id}`);
    showPage(id);
  });
});

window.addEventListener("popstate", () => showPage(location.hash.slice(1)));
showPage(location.hash.slice(1));

/* Rendu des collectifs, lieux et stickers */
const cards = (id, list, dir) =>
  list.forEach(([t, p, f]) =>
    $(id).append(
      el("div", { class: "card" }, [
        photo(dir + f, t),
        el("div", { class: "body" }, [
          el("h3", { text: t }),
          el("p", { text: p }),
        ]),
      ]),
    ),
  );

cards("orgs", ORGS, "assets/collectifs/");
cards("places", PLACES, "assets/lieux/");
