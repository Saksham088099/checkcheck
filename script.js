// Sample messages — replace with real content or fetch from API
const messages = [
  {
    id: "m1",
    title: "More About Don Bosco",
    date: "Oct 5, 2025",
    excerpt: "John Bosco, the father and friend of youth, dedicated his life to the service of the young.",
    body: `John Bosco, the father and friend of youth, was born on August 16, 1815, in Becchi, Italy. ... (full biography here).`
  },
  {
    id: "m2",
    title: "A Note on Discipline",
    date: "Sep 19, 2025",
    excerpt: "Discipline is taught by example. A few principles for students.",
    body: `Discipline means learning responsibility and developing habits... (full message).`
  },
  {
    id: "m3",
    title: "Annual Day Invitation",
    date: "Aug 8, 2025",
    excerpt: "Invitation and schedule for the annual function.",
    body: `We are pleased to invite all parents and students to the annual day... (full details).`
  }
];

// render message cards
const grid = document.getElementById("messagesGrid");
function escapeHtml(s){ return String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); }

function makeCard(item){
  const card = document.createElement("article");
  card.className = "message-card";
  card.setAttribute("role","listitem");
  card.innerHTML = `
    <div>
      <h4 class="message-title">${escapeHtml(item.title)}</h4>
      <div class="message-meta kv">${escapeHtml(item.date)}</div>
      <div class="message-excerpt">${escapeHtml(item.excerpt)}</div>
    </div>
    <div class="card-actions">
      <button class="btn" data-id="${item.id}">Read</button>
    </div>`;
  return card;
}
messages.forEach(m => grid.appendChild(makeCard(m)));

// modal logic
const modal = document.getElementById("modal");
const modalInner = document.getElementById("modalInner");
const modalClose = document.getElementById("modalClose");

// click read buttons
document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const id = btn.getAttribute("data-id");
  const item = messages.find(x => x.id === id);
  if (!item) return openModal(item);
  openModal(item);
});

function openModal(item){
  modal.setAttribute("aria-hidden","false");
  modalInner.innerHTML = `
    <h2>${escapeHtml(item.title)}</h2>
    <p class="kv">${escapeHtml(item.date)}</p>
    <p>${escapeHtml(item.body).replaceAll("\n","<br><br>")}</p>
  `;
  // lock body scroll
  document.documentElement.style.overflow = "hidden";
  document.body.style.overflow = "hidden";
  // focus for accessibility
  modalInner.focus();
}

// close handlers
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

function closeModal(){
  modal.setAttribute("aria-hidden","true");
  modalInner.innerHTML = "";
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

// founder buttons
document.querySelectorAll(".open-modal-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const t = btn.dataset.target;
    if (t === "donbosco") openModal({
      id: "founder-don",
      title: "St. John Bosco",
      date: "",
      body: `John Bosco was born on August 16, 1815... (full biography here).`
    });
    else if (t === "dominic") openModal({
      id: "founder-dom",
      title: "St. Dominic Savio",
      date: "",
      body: `Dominic Savio was one of Don Bosco's students... (biography).`
    });
  });
});
