// Wallet de billets : stockage local sur le téléphone (IndexedDB), jamais envoyé en ligne
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // --- Base de données locale ---
  const DB = "amsterdam-wallet", STORE = "tickets";
  function open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(DB, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" });
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function run(mode, fn) {
    const db = await open();
    return new Promise((res, rej) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => res(req && req.result);
      tx.onerror = () => rej(tx.error);
    });
  }
  const getAll = () => run("readonly", s => s.getAll());
  const save = t => run("readwrite", s => s.put(t));
  const remove = id => run("readwrite", s => s.delete(id));

  // --- Affichage des billets ---
  let byId = new Map();
  async function render() {
    let list;
    try { list = await getAll(); }
    catch { $("#tickets").innerHTML = '<div class="empty">Le stockage des billets n\'est pas disponible sur ce navigateur.</div>'; return; }

    list.sort((a, b) => a.kind === b.kind ? a.created - b.created : (a.kind === "aller" ? -1 : 1));
    byId = new Map(list.map(t => [t.id, t]));

    if (!list.length) {
      $("#tickets").innerHTML = `<div class="empty"><i class="ti ti-ticket"></i>Aucun billet pour l'instant.<br>Ajoute la capture d'écran du QR code de chaque billet ci-dessous.</div>`;
      return;
    }
    $("#tickets").innerHTML = list.map(t => {
      const tr = TRIP.trains[t.kind];
      return `<article class="ticket ${t.kind}">
        <div class="t-top"><span>${tr.label.toUpperCase()} · ${tr.date.toUpperCase()}</span><span class="t-brand">Eurostar</span></div>
        <div class="t-route">
          <div><b>${tr.dep}</b><span>${tr.from}</span></div>
          <i class="ti ti-train"></i>
          <div class="r"><b>${tr.arr}</b><span>${tr.to}</span></div>
        </div>
        <div class="t-bottom"><span>Passager</span><strong>${esc(t.name || "Voyageur")}</strong></div>
        <div class="t-actions">
          <button class="t-show" data-id="${t.id}"><i class="ti ti-qrcode"></i>Afficher le billet</button>
          <button class="t-del" data-id="${t.id}" aria-label="Supprimer"><i class="ti ti-trash"></i></button>
        </div>
      </article>`;
    }).join("");
  }

  // --- Plein écran pour le contrôleur ---
  let currentUrl = null;
  function show(id) {
    const t = byId.get(id);
    if (!t) return;
    const tr = TRIP.trains[t.kind];
    currentUrl = URL.createObjectURL(t.file);
    $("#viewer-head").textContent = `${tr.label} · ${tr.dep} ${tr.from} → ${tr.to} · ${t.name || "Voyageur"}`;
    $("#viewer-body").innerHTML = t.file.type === "application/pdf"
      ? `<iframe src="${currentUrl}" title="Billet"></iframe>`
      : `<img src="${currentUrl}" alt="Billet de train">`;
    $("#viewer").hidden = false;
  }
  function close() {
    $("#viewer").hidden = true;
    $("#viewer-body").innerHTML = "";
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    currentUrl = null;
  }

  $("#tickets").addEventListener("click", async e => {
    const showBtn = e.target.closest(".t-show");
    const delBtn = e.target.closest(".t-del");
    if (showBtn) show(showBtn.dataset.id);
    if (delBtn && confirm("Supprimer ce billet du téléphone ?")) { await remove(delBtn.dataset.id); render(); }
  });
  $("#viewer-close").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#viewer").hidden) close(); });

  // --- Ajout d'un billet ---
  const fileInput = $("#t-file");
  fileInput.addEventListener("change", () => {
    const f = fileInput.files[0];
    $("#t-file-label").textContent = f ? f.name : "Choisir la capture du billet (QR code)";
    $(".file").classList.toggle("ok", !!f);
    $("#t-error").hidden = true;
  });

  $("#ticket-form").addEventListener("submit", async e => {
    e.preventDefault();
    const file = fileInput.files[0];
    if (!file) { $("#t-error").textContent = "Choisis d'abord la capture du billet."; $("#t-error").hidden = false; return; }
    const kind = document.querySelector('input[name="kind"]:checked').value;
    const name = $("#t-name").value.trim();
    try {
      await save({ id: Date.now().toString(36), kind, name, file, created: Date.now() });
    } catch {
      $("#t-error").textContent = "Impossible d'enregistrer le billet sur ce téléphone.";
      $("#t-error").hidden = false;
      return;
    }
    e.target.reset();
    $("#t-file-label").textContent = "Choisir la capture du billet (QR code)";
    $(".file").classList.remove("ok");
    render();
  });

  render();
})();