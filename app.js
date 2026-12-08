(() => {
  const $ = s => document.querySelector(s);
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Bouton hôtel
  $("#fab-hotel").href = TripUtil.maps(TRIP.hotel.query);

  // Compte à rebours / prochaine étape
  function countdown() {
    const now = new Date(), start = new Date(TRIP.start), end = new Date(TRIP.end);
    const day = d => new Date(d.toLocaleDateString("sv-SE", { timeZone: "Europe/Amsterdam" }));
    let txt;
    if (now < start) {
      const d = Math.round((day(start) - day(now)) / 864e5);
      txt = d > 1 ? `Départ dans ${d} jours · train à 17:24 gare du Nord`
          : d === 1 ? "Départ demain · train à 17:24 gare du Nord"
          : "C'est le grand jour ! Train à 17:24 gare du Nord";
    } else if (now <= end) {
      const n = TripUtil.next();
      txt = n ? `Prochaine étape : ${n.time} · ${n.title}` : "Bon retour !";
    } else {
      txt = "Merci Amsterdam, à la prochaine 🌷";
    }
    $("#countdown").textContent = txt;
  }

  // Programme
  let currentDay = TripUtil.todayIndex();
  function renderDays() {
    $("#days").innerHTML = TRIP.days.map((d, i) =>
      `<button class="day ${i === currentDay ? "active" : ""}" data-i="${i}"><b>${d.short}</b><span>${d.subtitle}</span></button>`).join("");
  }
  function renderTimeline() {
    const next = TripUtil.next();
    const limit = Date.now() - 30 * 60000;
    TripUtil.allStops();
    $("#timeline").innerHTML = TRIP.days[currentDay].stops.map(s => {
      const isNext = next && next.id === s.id;
      const past = !isNext && s.date.getTime() < limit;
      return `<li class="stop ${isNext ? "next" : ""} ${past ? "past" : ""}">
        <div class="dot"><i class="ti ${s.icon}"></i><small>${s.time}</small></div>
        <div class="card">
          ${isNext ? '<span class="tag">À suivre</span>' : ""}
          <h3>${s.title}</h3><p>${s.desc}</p>
          ${s.place ? `<a class="go" href="${TripUtil.maps(s.place)}" target="_blank" rel="noopener"><i class="ti ti-map-pin"></i>Y aller</a>` : ""}
        </div></li>`;
    }).join("");
  }
  $("#days").addEventListener("click", e => {
    const b = e.target.closest(".day");
    if (!b) return;
    currentDay = +b.dataset.i;
    renderDays(); renderTimeline();
  });

  // Infos
  $("#infos").innerHTML = TRIP.infos.map(i =>
    `<div class="info ${i.wide ? "wide" : ""}"><i class="ti ${i.icon}"></i><div class="l">${i.label}</div><div class="v">${i.value}</div><div class="s">${i.sub}</div></div>`).join("");

  // Liste à réserver (sauvegardée sur le téléphone)
  const KEY = "amsterdam-todo";
  let done;
  try { done = new Set(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { done = new Set(); }
  function renderTodo() {
    $("#todo").innerHTML = TRIP.todo.map((t, i) =>
      `<label class="${done.has(i) ? "done" : ""}"><input type="checkbox" data-i="${i}" ${done.has(i) ? "checked" : ""}><span>${t}</span></label>`).join("");
  }
  $("#todo").addEventListener("change", e => {
    const i = +e.target.dataset.i;
    e.target.checked ? done.add(i) : done.delete(i);
    try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch {}
    renderTodo();
  });

  // Phrases + prononciation audio
  const cats = ["Toutes", ...new Set(TRIP.phrases.map(p => p.cat))];
  let cat = "Toutes";
  function renderPhrases() {
    $("#phrase-filters").innerHTML = cats.map(c =>
      `<button class="chip ${c === cat ? "active" : ""}" data-c="${c}">${c}</button>`).join("");
    $("#phrases").innerHTML = TRIP.phrases.filter(p => cat === "Toutes" || p.cat === cat).map(p =>
      `<li class="phrase"><div class="txt"><div class="nl">${p.nl}</div><div class="pr">${p.pr}</div><div class="fr">${p.fr}</div></div>
       <button class="speak" data-nl="${p.nl}" aria-label="Écouter"><i class="ti ti-volume"></i></button></li>`).join("");
  }
  function speak(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "nl-NL"; u.rate = 0.85;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith("nl"));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  $("#phrase-filters").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (b) { cat = b.dataset.c; renderPhrases(); }
  });
  $("#phrases").addEventListener("click", e => {
    const b = e.target.closest(".speak");
    if (b) speak(b.dataset.nl);
  });

  // Assistant Tulpje
  const chat = $("#chat");
  function addMsg(html, who, link) {
    const d = document.createElement("div");
    d.className = `msg ${who}`;
    d.innerHTML = (who === "bot" ? '<div class="bot-head"><span class="avatar">🌷</span>Tulpje</div>' : "")
      + html
      + (link ? `<br><a class="go" href="${link.href}" target="_blank" rel="noopener"><i class="ti ${link.icon || "ti-map-pin"}"></i>${link.label}</a>` : "");
    chat.appendChild(d);
    d.scrollIntoView({ behavior: "smooth", block: "end" });
    return d;
  }
  function ask(q) {
    if (!q.trim()) return;
    addMsg(esc(q), "me");
    const typing = addMsg('<span class="typing"><i></i><i></i><i></i></span>', "bot");
    setTimeout(() => {
      typing.remove();
      const r = Assistant.answer(q);
      addMsg(r.text, "bot", r.link);
    }, 600);
  }
  $("#composer").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#q").value;
    $("#q").value = "";
    ask(q);
  });
  const suggestions = ["On fait quoi maintenant ?", "Où est mon billet ?", "Comment dire je t'aime ?", "À quelle heure le train ?", "Où manger ?", "Un rooftop ?", "Programme de samedi", "Météo ?"];
  $("#suggestions").innerHTML = suggestions.map(s => `<button class="chip" type="button">${s}</button>`).join("");
  $("#suggestions").addEventListener("click", e => {
    const b = e.target.closest(".chip");
    if (b) ask(b.textContent);
  });
  addMsg("Hoi ! Moi c'est <strong>Tulpje</strong>, votre assistant de séjour 🌷 Demandez-moi le programme, le train, vos billets, où manger, ou comment dire quelque chose en néerlandais.", "bot");

  // Onglets
  document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + tab.dataset.view));
    document.body.classList.toggle("chat-open", ["assistant", "billets"].includes(tab.dataset.view));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));

  // Démarrage + mise à jour chaque minute
  function refresh() { countdown(); renderTimeline(); }
  renderDays(); refresh(); renderTodo(); renderPhrases();
  setInterval(refresh, 60000);

  // Mode hors ligne
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
})();