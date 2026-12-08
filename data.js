// Toutes les données du séjour : modifie ici les horaires, lieux et textes
const TRIP = {
  start: "2026-12-18T17:24:00+01:00",
  end: "2026-12-20T23:35:00+01:00",

  hotel: {
    name: "Grand Hotel Amrâth",
    address: "Prins Hendrikkade 108, Amsterdam",
    query: "Grand Hotel Amrâth, Prins Hendrikkade 108, Amsterdam"
  },

  trains: {
    aller:  { label: "Aller",  date: "Ven 18 déc", dep: "17:24", from: "Paris Nord",   arr: "20:50", to: "Amsterdam C." },
    retour: { label: "Retour", date: "Dim 20 déc", dep: "20:10", from: "Amsterdam C.", arr: "23:35", to: "Paris Nord" }
  },

  days: [
    { short: "Ven 18", subtitle: "Arrivée", date: "2026-12-18", stops: [
      { id: "v1", time: "17:24", icon: "ti-train", title: "Train Paris → Amsterdam",
        desc: "Départ gare du Nord, arrivée à Amsterdam Centraal à 20:50.", place: null },
      { id: "v2", time: "21:05", icon: "ti-building", title: "Check-in au Grand Hotel Amrâth",
        desc: "Sortie principale de la gare, à gauche le long du quai. 5 à 10 min à pied.",
        place: "Grand Hotel Amrâth, Prins Hendrikkade 108, Amsterdam" },
      { id: "v3", time: "21:15", icon: "ti-candle", title: "Dîner de chabbat dans la chambre",
        desc: "Repas Chabbat To Go du Habad, déposé à la réception.", place: null },
      { id: "v4", time: "22:15", icon: "ti-bulb", title: "Balade aux lumières",
        desc: "Les œuvres du Light Festival le long des canaux, allumées jusqu'à 23:00.",
        place: "Nieuwmarkt, Amsterdam" }
    ]},
    { short: "Sam 19", subtitle: "Chabbat", date: "2026-12-19", stops: [
      { id: "s1", time: "10:00", icon: "ti-building-skyscraper", title: "A'DAM Lookout et la balançoire",
        desc: "Ferry gratuit derrière la gare, 3 min de traversée. Balançoire à 100 m de haut !",
        place: "A'DAM Lookout, Amsterdam" },
      { id: "s2", time: "12:30", icon: "ti-tools-kitchen-2", title: "Déjeuner de chabbat au Habad",
        desc: "Albert Cuypstraat 165, sur inscription.", place: "Chabad House, Albert Cuypstraat 165, Amsterdam" },
      { id: "s3", time: "14:30", icon: "ti-trees", title: "Balade De Pijp et Vondelpark",
        desc: "Jolies rues, maisons de canal et grand parc en hiver.", place: "Vondelpark, Amsterdam" },
      { id: "s4", time: "16:00", icon: "ti-christmas-tree", title: "Marché de Noël du Museumplein",
        desc: "Pour l'ambiance. Ouvert de 12:00 à 21:00.", place: "Museumplein, Amsterdam" },
      { id: "s5", time: "17:25", icon: "ti-moon-stars", title: "Fin de chabbat",
        desc: "Retour tranquille à l'hôtel.", place: "Grand Hotel Amrâth, Prins Hendrikkade 108, Amsterdam" },
      { id: "s6", time: "18:00", icon: "ti-droplet", title: "Spa et piscine de l'hôtel",
        desc: "Moment détente à deux. Horaires à vérifier à la réception.", place: null },
      { id: "s7", time: "20:00", icon: "ti-tools-kitchen-2", title: "Dîner",
        desc: "Cachère au Habad, ou poisson et végétarien autour de Nieuwmarkt.", place: "Nieuwmarkt, Amsterdam" },
      { id: "s8", time: "22:00", icon: "ti-glass-full", title: "Cocktail au rooftop LuminAir",
        desc: "En haut du DoubleTree, toute la ville illuminée. À 5 min de l'hôtel.",
        place: "DoubleTree by Hilton Amsterdam Centraal Station" }
    ]},
    { short: "Dim 20", subtitle: "Retour", date: "2026-12-20", stops: [
      { id: "d1", time: "10:00", icon: "ti-luggage", title: "Check-out",
        desc: "Laisser les bagages à la réception.", place: null },
      { id: "d2", time: "10:30", icon: "ti-building-church", title: "Quartier culturel juif",
        desc: "Synagogue portugaise et Musée juif, tout près de l'hôtel.", place: "Portuguese Synagogue, Amsterdam" },
      { id: "d3", time: "13:00", icon: "ti-ice-skating", title: "Marché de Noël et patinoire",
        desc: "Chocolat chaud, oliebollen et patin à deux.", place: "Museumplein, Amsterdam" },
      { id: "d4", time: "14:30", icon: "ti-palette", title: "Rijksmuseum ou Van Gogh",
        desc: "Optionnel. Billets en ligne à l'avance.", place: "Rijksmuseum, Amsterdam" },
      { id: "d5", time: "17:00", icon: "ti-ship", title: "Croisière Light Festival",
        desc: "Les lumières vues depuis les canaux. Départ près de la gare.", place: "Amsterdam Centraal" },
      { id: "d6", time: "18:30", icon: "ti-tools-kitchen-2", title: "Dîner rapide et bagages",
        desc: "Récupérer les sacs à l'hôtel. Être en gare vers 19:40.",
        place: "Grand Hotel Amrâth, Prins Hendrikkade 108, Amsterdam" },
      { id: "d7", time: "20:10", icon: "ti-train", title: "Train retour",
        desc: "Amsterdam Centraal → Paris gare du Nord, arrivée 23:35.", place: "Amsterdam Centraal" }
    ]}
  ],

  infos: [
    { icon: "ti-train", label: "Train aller", value: "17:24 → 20:50", sub: "Ven. 18 · Paris Nord → Amsterdam Centraal" },
    { icon: "ti-train", label: "Train retour", value: "20:10 → 23:35", sub: "Dim. 20 · en gare vers 19:40" },
    { icon: "ti-building", label: "Hôtel", value: "Grand Hotel Amrâth", sub: "Prins Hendrikkade 108 · 5-10 min de la gare", wide: true },
    { icon: "ti-candle", label: "Chabbat", value: "≈ 16:10 → 17:25", sub: "Vendredi → samedi" },
    { icon: "ti-bulb", label: "Light Festival", value: "16:30 – 23:00", sub: "Tous les soirs, gratuit à pied" },
    { icon: "ti-christmas-tree", label: "Marché de Noël", value: "12:00 – 21:00", sub: "Museumplein, jusqu'au 27 déc." },
    { icon: "ti-cloud-rain", label: "Météo", value: "2 à 10 °C", sub: "Vent et crachin, bonnet conseillé" },
    { icon: "ti-urgent", label: "Urgences", value: "112", sub: "Police, pompiers, ambulance", wide: true }
  ],

  todo: [
    "Repas de chabbat au Habad (vendredi soir et samedi midi)",
    "Billets A'DAM Lookout et balançoire",
    "Table au LuminAir samedi soir",
    "Dîner du samedi soir",
    "Croisière Light Festival dimanche 17:00",
    "Billets de musée (optionnel)",
    "Captures des billets de train ajoutées dans l'onglet Billets"
  ],

  phrases: [
    { cat: "Bases", nl: "Hoi!", pr: "hoï", fr: "Salut !" },
    { cat: "Bases", nl: "Goedemorgen", pr: "khou-deu-mor-kheun", fr: "Bonjour (le matin)" },
    { cat: "Bases", nl: "Dank je wel", pr: "dank-yeu-vèl", fr: "Merci beaucoup" },
    { cat: "Bases", nl: "Alsjeblieft", pr: "al-cheu-blift", fr: "S'il te plaît / Voilà" },
    { cat: "Bases", nl: "Sorry", pr: "so-ri", fr: "Pardon" },
    { cat: "Bases", nl: "Ja / Nee", pr: "ya / né", fr: "Oui / Non" },
    { cat: "Café", nl: "Proost!", pr: "prôst", fr: "Santé !" },
    { cat: "Café", nl: "Lekker!", pr: "lèk-keur", fr: "Trop bon !" },
    { cat: "Café", nl: "Gezellig", pr: "kheu-zèl-likh", fr: "Cosy, chaleureux" },
    { cat: "Café", nl: "Twee warme chocolademelk, graag", pr: "tvé var-meu cho-co-la-deu-mèlk, khrakh", fr: "Deux chocolats chauds, s'il vous plaît" },
    { cat: "Café", nl: "Mag ik de rekening?", pr: "makh ik deu ré-keu-ning", fr: "L'addition, s'il vous plaît ?" },
    { cat: "Café", nl: "Ik heb honger", pr: "ik hèp hong-eur", fr: "J'ai faim" },
    { cat: "Ville", nl: "Hoeveel kost het?", pr: "hou-vél kost eut", fr: "Combien ça coûte ?" },
    { cat: "Ville", nl: "Waar is het station?", pr: "var iss eut sta-sionn", fr: "Où est la gare ?" },
    { cat: "Ville", nl: "Spreekt u Engels?", pr: "sprékt u èng-euls", fr: "Vous parlez anglais ?" },
    { cat: "Ville", nl: "Tot straks!", pr: "tot straks", fr: "À tout à l'heure !" },
    { cat: "Amour", nl: "Ik hou van jou", pr: "ik-hao-fan-yao", fr: "Je t'aime" },
    { cat: "Amour", nl: "Je bent zo mooi", pr: "yeu bènt zô moï", fr: "Tu es si belle" },
    { cat: "Amour", nl: "Schatje", pr: "skhat-yeu", fr: "Mon cœur" },
    { cat: "Amour", nl: "Een kusje?", pr: "eun keuss-yeu", fr: "Un bisou ?" },
    { cat: "Verbes", nl: "Ik ben", pr: "ik bèn", fr: "Je suis" },
    { cat: "Verbes", nl: "Jij bent", pr: "yeï bènt", fr: "Tu es" },
    { cat: "Verbes", nl: "Wij zijn", pr: "veï zeïn", fr: "Nous sommes" },
    { cat: "Verbes", nl: "Ik heb", pr: "ik hèp", fr: "J'ai" },
    { cat: "Verbes", nl: "Hij heeft", pr: "heï héft", fr: "Il a" },
    { cat: "Verbes", nl: "Ik ga", pr: "ik kha", fr: "Je vais" },
    { cat: "Verbes", nl: "Wij gaan", pr: "veï khan", fr: "Nous allons" },
    { cat: "Verbes", nl: "Ik wil", pr: "ik vil", fr: "Je veux" },
    { cat: "Verbes", nl: "Ik kan", pr: "ik kan", fr: "Je peux" },
    { cat: "Verbes", nl: "Ik eet", pr: "ik ét", fr: "Je mange" },
    { cat: "Verbes", nl: "Ik drink", pr: "ik drink", fr: "Je bois" },
    { cat: "Verbes", nl: "Ik hou van", pr: "ik hao fan", fr: "J'aime" }
  ]
};

// Petits outils partagés
const TripUtil = {
  maps(place) {
    return "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + encodeURIComponent(place);
  },
  allStops() {
    const out = [];
    TRIP.days.forEach((d, di) => d.stops.forEach(s => {
      s.date = new Date(`${d.date}T${s.time}:00+01:00`);
      s.dayIndex = di;
      out.push(s);
    }));
    return out;
  },
  next() {
    const limit = Date.now() - 30 * 60000; // une étape reste "en cours" 30 min
    return this.allStops().find(s => s.date.getTime() >= limit) || null;
  },
  todayIndex() {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" });
    const i = TRIP.days.findIndex(d => d.date === today);
    return i < 0 ? 0 : i;
  }
};