// Tulpje : assistant de séjour hors ligne, à base de règles
const Assistant = (() => {
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[?!.,;:«»"]/g, " ").replace(/\s+/g, " ").trim();
  const has = (q, words) => words.some(w => q.includes(w));
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const link = (place, label, icon = "ti-map-pin") => ({ href: TripUtil.maps(place), label, icon });
  const fmt = s => `<strong>${s.time}</strong> · ${s.title}`;

  const TRANSLATE = ["comment dire", "comment on dit", "comment dit", "traduis", "traduire", "traduction", "en neerlandais", "en hollandais"];

  function translate(q) {
    let term = q.replace(/comment (on )?(dit-on|dit on|dit|dire)|traduis|traduire|traduction( de)?|en neerlandais|en hollandais|stp|svp|s'il te plait/g, " ")
      .replace(/\s+/g, " ").trim()
      .replace(/^(le mot|la phrase|de|du|des|un|une)\s+/, "");
    if (!term) return { text: "Dis-moi ce que tu veux traduire, par exemple « comment dire merci ? »" };
    const hits = TRIP.phrases.filter(p => {
      const fr = norm(p.fr).replace(/ \(.*\)/, "");
      return fr.includes(term) || term.includes(fr);
    }).slice(0, 3);
    if (!hits.length) {
      return { text: `Je n'ai pas « ${esc(term)} » dans mon petit lexique. Regarde l'onglet <strong>Phrases</strong>, ou essaie un mot plus simple.` };
    }
    return { text: hits.map(p => `<strong>${p.nl}</strong><br><em>${p.pr}</em> = ${p.fr}`).join("<br><br>")
      + "<br><br>Tu peux l'écouter dans l'onglet Phrases 🔊" };
  }

  function dayPlan(i) {
    const d = TRIP.days[i];
    return { text: `<strong>${d.short} · ${d.subtitle}</strong><br>` + d.stops.map(fmt).join("<br>") };
  }

  function nextStep() {
    if (Date.now() < new Date(TRIP.start).getTime()) {
      return { text: "Le séjour n'a pas encore commencé ! Première étape : <strong>vendredi 18 à 17:24</strong>, le train à gare du Nord. Pensez à la liste « À réserver » dans l'onglet Infos." };
    }
    const n = TripUtil.next();
    if (!n) return { text: "Le séjour est terminé… J'espère que c'était magique 🌷" };
    return { text: `Prochaine étape : ${fmt(n)}<br>${n.desc}`, link: n.place ? link(n.place, "Y aller") : null };
  }

  const rules = [
    [["urgence", "police", "ambulance", "medecin", "hopital", "112", "perdu", "vole"],
      () => ({ text: "En cas d'urgence aux Pays-Bas : <strong>112</strong> (police, pompiers, ambulance). Pour un souci moins grave, la réception de l'hôtel peut vous aider à toute heure." })],
    [["billet", "qr", "ticket", "wallet", "controleur"],
      () => ({ text: "Vos billets sont dans l'onglet <strong>Billets</strong> 🎫 Appuie sur « Afficher le billet » pour montrer le QR code en grand au contrôleur, et monte la luminosité de l'écran. Pas encore ajoutés ? Fais une capture du QR code dans l'appli Eurostar, puis ajoute-la dans l'onglet." })],
    [["hotel", "rentrer", "dormir", "chambre", "adresse"],
      () => ({ text: `Votre hôtel : <strong>${TRIP.hotel.name}</strong>, ${TRIP.hotel.address}. À 5-10 min à pied de la gare centrale.`,
               link: link(TRIP.hotel.query, "Itinéraire vers l'hôtel", "ti-home") })],
    [["train", "gare", "retour", "depart", "eurostar"],
      () => ({ text: "<strong>Aller</strong> : ven. 18 · 17:24 Paris Nord → 20:50 Amsterdam Centraal<br><strong>Retour</strong> : dim. 20 · 20:10 Amsterdam Centraal → 23:35 Paris Nord<br>Soyez en gare 30 min avant.",
               link: link("Amsterdam Centraal", "Itinéraire vers la gare", "ti-train") })],
    [["chabbat", "shabbat", "shabat", "bougie", "havdala"],
      () => ({ text: "À Amsterdam, chabbat commence vendredi vers <strong>16:10</strong> et se termine samedi vers <strong>17:25</strong>. Vérifiez l'horaire exact auprès du Habad." })],
    [["meteo", "quel temps", "pluie", "pleut", "froid", "parapluie"],
      () => ({ text: "Prévoyez 2 à 10 °C, du vent et du crachin : bonnet, écharpe, veste imperméable et bonnes chaussures. Le parapluie souffre avec le vent ! Vérifiez la prévision la veille." })],
    [["lumiere", "light", "festival"],
      () => ({ text: "L'Amsterdam Light Festival : des œuvres lumineuses sur les canaux, tous les soirs de <strong>16:30 à 23:00</strong>. Gratuit à pied, et croisière prévue dimanche à 17:00." })],
    [["marche", "noel", "patin"],
      () => ({ text: "Le marché de Noël du Museumplein est ouvert de <strong>12:00 à 21:00</strong> jusqu'au 27 décembre, avec la patinoire. Au programme : samedi 16:00 pour l'ambiance, dimanche 13:00 pour le patin.",
               link: link("Museumplein, Amsterdam", "Itinéraire vers le Museumplein") })],
    [["manger", "faim", "resto", "restaurant", "diner", "dejeuner", "cacher", "casher", "kosher", "petit dej"],
      () => ({ text: "Cachère : le Habad (Albert Cuypstraat 165) pour les repas de chabbat, sur inscription. Sinon, poisson ou végétarien autour de Nieuwmarkt, à 5 min de l'hôtel. À goûter : stroopwafel, oliebollen et appeltaart 😋",
               link: link("Chabad House, Albert Cuypstraat 165, Amsterdam", "Itinéraire vers le Habad") })],
    [["rooftop", "cocktail", "un verre", "bar", "boire"],
      () => ({ text: "Le <strong>LuminAir</strong>, en haut du DoubleTree juste à côté de la gare : toute la ville illuminée sous vos pieds. Prévu samedi à 22:00, pensez à réserver.",
               link: link("DoubleTree by Hilton Amsterdam Centraal Station", "Itinéraire vers le LuminAir", "ti-glass-full") })],
    [["balancoire", "lookout", "activite", "fun", "drole"],
      () => ({ text: "L'<strong>A'DAM Lookout</strong> : une balançoire à 100 m au-dessus du vide ! Ferry gratuit derrière la gare (3 min). Environ 16,50 € l'entrée en ligne + 7,50 € la balançoire. Ouvert de 10:00 à 22:00.",
               link: link("A'DAM Lookout, Amsterdam", "Itinéraire vers l'A'DAM Lookout") })],
    [["spa", "piscine", "sauna"],
      () => ({ text: "Le spa de l'hôtel est prévu samedi à 18:00, juste après chabbat. Demandez les horaires à la réception en arrivant." })],
    [["coffee", "cannabis", "space cake", "cookie"],
      () => ({ text: "Autorisé à partir de 18 ans, avec une pièce d'identité. Pas de joint dans la rue du quartier rouge, rien acheter dans la rue, et ne rien rapporter en France. Les space cakes mettent 1 à 2 h à agir : attendez avant d'en reprendre, et pas d'alcool avec." })],
    [["vendredi"], () => dayPlan(0)],
    [["samedi"], () => dayPlan(1)],
    [["dimanche"], () => dayPlan(2)],
    [["maintenant", "prochain", "prochaine", "on fait quoi", "quoi faire", "apres", "ensuite", "programme", "aujourd"], nextStep],
    [["bonjour", "salut", "hello", "hoi", "coucou"], () => ({ text: "Hoi ! 👋 Qu'est-ce que je peux faire pour vous ?" })],
    [["merci", "dank"], () => ({ text: "Graag gedaan ! (= avec plaisir 😉)" })]
  ];

  function answer(raw) {
    const q = norm(raw);
    if (has(q, TRANSLATE)) return translate(q);
    for (const [words, fn] of rules) if (has(q, words)) return fn();
    return { text: "Hmm, je n'ai pas compris 🤔 Essaie : « on fait quoi maintenant ? », « où manger ? », « comment dire je t'aime ? » ou « où est mon billet ? »" };
  }

  return { answer };
})();