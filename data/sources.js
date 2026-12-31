window.APP_DATA = window.APP_DATA || {};
window.APP_DATA.sources = {};
const PRESS_SOURCE_IDS = new Set([
  "lm05", "hu05", "nmv08", "tf14", "nm18", "nm20", "nm21", "nm23a", "nm23b",
  "nm25a", "nm25c", "nm26a", "mou28", "so26", "nm26b", "nm23m", "ac23m",
  "tf26", "hu26", "20m", "med", "nm26c", "libLGBT", "lib2005", "sp1543",
  "nmLGBT", "nmSpag", "nmAdin", "acSpag", "nmHitler", "fr3Hitler", "nm2020",
  "nmNN1", "nmNN2", "nmNN3", "nmRixe", "fr3QDP",
]);
const TESTIMONY_SOURCE_IDS = new Set([
  "temo", "temo-6", "temo-7", "temo-8", "temo-9", "temo-10"
]);

[
  ["temo", "Témoignage non public", "", ""],
  ["temo-6", "Témoignage public n°6", "", "#temo-6"],
  ["temo-7", "Témoignage public n°7", "", "#temo-7"],
  ["temo-8", "Témoignage public n°8", "", "#temo-8"],
  ["temo-9", "Témoignage public n°9", "", "#temo-9"],
  ["temo-10", "Témoignage public n°9", "", "#temo-10"],
  ["idd", "Identification par l'Ousservatori", "", ""],
  ["lm05", "Le Monde", "30/12/2005", "https://www.lemonde.fr/societe/article/2005/12/30/une-soupe-au-porc-pour-les-sans-abri-cree-la-polemique-a-nice_725765_3224.html"],
  ["hu05", "L'Humanité", "23/12/2005", "https://www.humanite.fr/societe/extreme-droite/a-nice-la-tres-mauvaise-soupe-du-bloc-identitaire"],
  ["nmv08", "Nice MaVille", "23/03/2008", "https://nice.maville.com/actu/actudet_--Nice-Rixe-huit-mois-avec-sursis-pour-le-sympathisant-FN-tres-bien-arme_loc-587726_actu.Htm"],
  ["tf14", "TF1", "04/10/2016", "https://www.tf1info.fr/justice-faits-divers/prison-ferme-pour-l-elu-fn-philippe-vardon-apres-une-rixe-a-frejus-en-2014-2005983.html"],
  ["nm18", "Nice Matin", "26/04/2018", "https://www.nicematin.com/faits-divers/l-adorateur-nicois-du-3e-reich-interpelle-arme-comme-un-porte-avions-sur-la-prom-226135"],
  ["nm20", "Nice Matin", "02/09/2020", "https://www.nicematin.com/faits-divers/un-commando-d-extreme-droite-a-l-origine-de-la-violente-agression-sur-un-campus-de-nice-565139"],
  ["nm21", "Nice Matin", "04/12/2021", "https://www.nicematin.com/faits-divers/des-jeunes-communistes-agresses-par-des-neonazis-en-marge-d-une-manifestation-a-nice-731338"],
  ["nm23a", "Nice Matin", "24/02/2023", "https://www.nicematin.com/faits-de-societe/fight-club-a-nice-des-jeunes-lies-a-l-ultra-droite-investissent-les-arenes-de-cimiez-pour-des-combats-sauvages-830407"],
  ["nm23b", "Nice Matin", "29/03/2023", "https://www.nicematin.com/societe/social/plaintes-temoignages-accusations-on-en-sait-plus-sur-la-bagarre-entre-extreme-gauche-et-extreme-droite-lors-du-blocus-du-campus-carlone-a-nice-837738"],
  ["nm25a", "Nice Matin", "02/05/2025", "https://www.nicematin.com/societe/vie-locale/par-cette-manifestation-on-vient-reprendre-nos-places-nos-rues-les-jeunes-identitaires-a-visage-decouvert-pour-la-premiere-fois-devant-la-statue-jeanne-d-arc-a-nice-984163"],
  ["nm25c", "Nice Matin", "29/12/2025", "https://www.nicematin.com/faits-divers/violemment-agresses-en-pleine-nuit-par-une-bande-cagoulee-dans-le-vieux-nice-ils-temoignent-les-insultes-racistes-font-encore-plus-mal-que-les-coups-10662602"],
  ["nm26a", "Nice Matin", "04/05/2026", "https://www.nicematin.com/societe/justice/les-deux-jeunes-militants-d-extreme-droite-interpelles-pour-violenes-en-marge-d-un-rassemblement-antifasciste-a-nice-finalement-juges-en-juillet-10679323"],
  ["mou28", "Le Mouais", "28/03/2026", "https://mouais.org/election-ciotti-agression-fasciste-nice/"],
  ["flag", "Communiqué de FLAG!", "26/05/2026", "https://www.instagram.com/p/DYyyVTmDKOF"],
  ["so26", "Sud Ouest", "30/04/2026", "https://www.sudouest.fr/faits-divers/deux-jeunes-de-l-ultradroite-interpelles-pour-des-violences-a-nice-un-poing-americain-et-des-objets-nazis-retrouves-chez-eux-28885264.php"],
  ["nm26b", "Nice Matin", "04/07/2026", "https://www.nicematin.com/societe/justice/violences-en-marge-d-une-manifestation-antifasciste-a-nice-deux-jeunes-consideres-comme-des-sympathisants-de-l-ultradroite-condamnes-10687983"],
  ["nm23m", "Nice Matin", "23/03/2026", "https://www.nicematin.com/faits-divers/apres-la-manifestation-lancee-par-la-cgt-spectacle-06-des-sympathisants-agresses-par-des-individus-cagoules-a-nice-10674068"],
  ["ac23m", "Actu.fr", "25/03/2026", "https://actu.fr/provence-alpes-cote-d-azur/nice_06088/violente-agression-dans-les-ruelles-du-vieux-nice-ce-que-l-on-sait-de-l-enquete_64051880.html"],
  ["tf26", "TF1", "27/10/2026", "https://www.tf1info.fr/justice-faits-divers/violences-de-l-ultradroite-a-nice-au-tribunal-les-10-prevenus-nient-avoir-participe-aux-affrontements-du-24-octobre-2472349.html"],
  ["hu26", "L'Humanité", "25/11/2026", "https://www.youtube.com/shorts/PFEU2IQia-s"],
  ["20m", "20 Minutes", "30/10/2026", "https://www.20minutes.fr/societe/4258939-20261030-militant-ultradroite-revendique-liens-entre-milice-police-lors-manif-24-octobre-nice"],
  ["med", "Médiapart", "30/10/2026", "https://www.mediapart.fr/journal/france/301026/nice-le-24-octobre-l-extreme-droite-frappe-les-policiers-regardent"],
  ["nm26c", "Nice Matin", "13/11/2026", "https://www.nicematin.com/faits-divers/une-enquete-ouverte-apres-une-agression-denoncee-comme-raciste-dans-le-vieux-nice-10759137"],
  ["nr14", "Communiqué de Nice Résistante", "04/12/2026", "https://instagram.com/p/DgihB-OEa7g"],
  ["na01", "Communiqué de Nissa Antifa", "01/07/2026", "https://www.instagram.com/p/DaQ2_HHE82i"],
  ["nmLGBT", "Nice Matin", "28/11/2026", "https://www.nicematin.com/faits-divers/face-a-des-intimidations-inacceptables-eric-ciotti-fait-intervenir-la-police-pour-securiser-le-centre-lgbt-de-nice-10769829"],
  ["libLGBT", "Libération", "28/11/2026", "https://www.liberation.fr/societe/le-centre-lgbt-de-nice-victime-dintimidations-de-la-part-du-groupuscule-dextreme-droite-aquila-popularis-20261201_S3Q5IH63RVDPHGCCV22ZOONNME/"],
  ["lib2005", "Libération", "04/05/2005", "https://www.liberation.fr/societe/2005/05/04/enquete-sur-la-face-cachee-des-jeunesses-identitaires_518619/"],
  ["sp1543", "Street Press", "08/02/2022", "https://www.streetpress.com/1644259006-club-1543-bistrot-prefere-extreme-droite-nicoise/"],
  ["nmSpag", "Nice Matin", "16/04/2026", "https://www.nicematin.com/societe/l-ultra-droite-nicoise-prevoit-un-hommage-a-spaggiari-ce-vendredi-l-evenement-fait-un-tolle-10677214"],
  ["nmAdin", "Nice Matin", "11/11/2026", "https://www.nicematin.com/societe/une-figure-du-neofascisme-italien-invitee-a-nice-la-conference-de-l-ultradroite-cree-de-vives-tensions-10758235"],
  ["acSpag", "Actu.fr", "17/04/2026", "https://actu.fr/provence-alpes-cote-d-azur/nice_06088/nice-une-soiree-tres-polemique-et-sous-haute-tension-organisee-des-forces-de-police-mobilisees_64149952.html"],
  ["nmHitler", "Nice Matin", "26/03/2026", "https://www.nicematin.com/faits-divers/un-sticker-neonazi-avec-le-portrait-d-hitler-portant-l-inscription-nice-c-est-l-allemagne-decouvert-dans-le-vieux-nice-10674459"],
  ["fr3Hitler", "France 3", "25/03/2026", "https://france3-regions.franceinfo.fr/provence-alpes-cote-d-azur/alpes-maritimes/nice/portrait-d-hitler-insigne-ss-croix-celtique-des-autocollants-neo-nazis-decouverts-dans-le-vieux-nice-3323711.html"],
  ["nm2020", "Nice Matin", "20/11/2020", "https://www.nicematin.com/societe/jeunesse/ils-isolent-leurs-victimes-et-tapent-vite-fait-agresse-par-l-ultra-droite-a-nice-il-raconte-leurs-methodes-605586"],
  ["ca2022", "Communiqué du Collectif Antifasciste", "07/05/2022", "https://ademonice06.com/violences-dextreme-droite-a-nice-toujours/"],
  ["nmNN1", "Nice Matin", "26/09/2018", "https://www.nicematin.com/faits-divers/ces-neo-nazis-nicois-qui-sevissent-en-toute-impunite-sur-le-web-et-dans-les-rues-de-la-ville-264041"],
  ["nmNN2", "Nice Matin", "14/03/2019", "https://www.nicematin.com/faits-divers/degradation-d-une-plaque-hommage-aux-deportes-qui-sont-les-neo-nazis-de-nice-nationaliste-305950"],
  ["nmNN3", "Nice Matin", "26/11/2019", "https://www.nicematin.com/societe/justice/le-groupuscule-neonazi-incitait-a-la-haine-des-juifs-et-des-homosexuels-la-justice-a-tranche-a-nice-434628"],
  ["nmRixe", "Nice Matin", "10/12/2026", "https://www.nicematin.com/faits-divers/rixe-sur-les-voies-du-tram-a-nice-entre-groupuscule-d-ultra-droite-et-antifas-en-marge-de-la-venue-du-depute-lfi-thomas-portes-10774277"],
  ["fr3QDP", "France 3", "11/12/2026", "https://france3-regions.franceinfo.fr/provence-alpes-cote-d-azur/alpes-maritimes/nice/affrontements-entre-extreme-droite-et-antifascistes-en-marge-de-la-venue-d-un-depute-lfi-a-nice-neuf-personnes-interpellees-aucun-blesse-3464462.html"],
].forEach(([id, label, date, url]) => {
  const isUrl = (value) => typeof value === "string" && /^https?:\/\//i.test(value);
  window.APP_DATA.sources[id] = {
    label,
    date: isUrl(date) ? "" : date,
    url: url || (isUrl(date) ? date : ""),
    press: PRESS_SOURCE_IDS.has(id),
    testimony: TESTIMONY_SOURCE_IDS.has(id),
  };
});
