const chapters = [...document.querySelectorAll(".slide")];
const select = document.querySelector("#chapitre");
const previous = document.querySelector("#precedent");
const next = document.querySelector("#suivant");
const progress = document.querySelector("#progression");
const partLabel = document.querySelector("#partie");
const fullScreen = document.querySelector("#plein-ecran");
const notes = document.querySelector("#notes");
const notesTitle = document.querySelector("#titre-notes");
const notesContent = document.querySelector("#contenu-notes");
let position = 0;

for (const [index, chapter] of chapters.entries()) {
  select.add(new Option(String(index + 1).padStart(2, "0") + " · " + chapter.dataset.title, index));
}

function requestedPage() {
  const aliases = {"resultats-initiaux": "vulnerabilites", chiffres: "methodologie", outils: "schemathesis", survente: "corrections",
    panier: "validation", contributions: "conclusion"};
  const fragment = location.hash.slice(1);
  return Math.max(0, chapters.findIndex(chapter => chapter.id === (aliases[fragment] ?? fragment)));
}

function render() {
  position = requestedPage();
  chapters.forEach((chapter, index) => { chapter.hidden = index !== position; });
  if (document.activeElement.closest(".slide[hidden]")) document.activeElement.blur();
  select.value = position;
  partLabel.textContent = chapters[position].dataset.part;
  previous.disabled = position === 0;
  next.disabled = position === chapters.length - 1;
  progress.textContent = String(position + 1).padStart(2, "0") + " / " + chapters.length;
  window.scrollTo(0, 0);
}

function go(index) {
  if (!chapters[index]) return;
  location.hash = chapters[index].id;
  render();
}

previous.addEventListener("click", () => go(position - 1));
next.addEventListener("click", () => go(position + 1));
select.addEventListener("change", () => go(Number(select.value)));
window.addEventListener("hashchange", () => { if (requestedPage() !== position) render(); });
window.addEventListener("keydown", event => {
  if (notes.open) return;
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("select,input")) return;
  const actions = {ArrowLeft: () => go(position - 1), ArrowRight: () => go(position + 1), Home: () => go(0), End: () => go(chapters.length - 1)};
  if (Object.hasOwn(actions, event.key)) {
    event.preventDefault();
    actions[event.key]();
  }
});
document.querySelector("#ouvrir-notes").addEventListener("click", () => {
  const chapter = chapters[position];
  notesTitle.textContent = chapter.dataset.title;
  notesContent.replaceChildren();
  for (const [title, description] of chapterNotes[chapter.id]) {
    const heading = document.createElement("h3");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = description;
    notesContent.append(heading, paragraph);
  }
  notes.showModal();
});
if (!document.fullscreenEnabled) fullScreen.hidden = true;
fullScreen.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    fullScreen.hidden = true;
  }
});
// En plein écran, les barres et le pointeur disparaissent quand la souris ne bouge plus.
let idleTimer;
function wake() {
  document.documentElement.classList.remove("idle");
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => document.documentElement.classList.add("idle"), 1500);
}
window.addEventListener("mousemove", wake);
document.addEventListener("fullscreenchange", () => {
  fullScreen.blur();
  wake();
  fullScreen.textContent = document.fullscreenElement ? "Quitter le plein écran" : "Plein écran";
});

const demoImages = {
  "02-catalogue": ["Catalogue", "Un visiteur peut parcourir le catalogue. Le compte USER gère son panier et consulte ses commandes."],
  "05-panier": ["Panier", "Le client ajuste son panier et confirme une commande fictive."],
  "08-compte": ["Compte", "Le client retrouve son profil et ses propres commandes."]
};
const demoButtons = [...document.querySelectorAll("[data-image]")];
for (const button of demoButtons) {
  button.addEventListener("click", () => {
    const image = document.querySelector("#demo-image");
    const [title, description] = demoImages[button.dataset.image];
    image.src = "assets/" + button.dataset.image + ".png";
    image.alt = "Capture · " + title;
    document.querySelector("#demo-text").textContent = description;
    demoButtons.forEach(item => item.setAttribute("aria-pressed", item === button));
  });
}
render();
