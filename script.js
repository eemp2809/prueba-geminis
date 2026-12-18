const SPOTIFY_TRACK_ID = "";

const chapters = Array.from(document.querySelectorAll(".chapter"));
const dots = Array.from(document.querySelectorAll(".dot"));
const counter = document.getElementById("chapterCounter");
let currentChapter = 0;

function showChapter(index) {
  if (index < 0 || index >= chapters.length) return;
  currentChapter = index;
  chapters.forEach((sec, i) => sec.classList.toggle("active", i === index));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  if (counter) {
    counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => showChapter(currentChapter + 1));
});
document.querySelectorAll("[data-prev]").forEach((btn) => {
  btn.addEventListener("click", () => showChapter(currentChapter - 1));
});
dots.forEach((dot) => {
  dot.addEventListener("click", () => showChapter(Number(dot.dataset.go)));
});
const restartBtn = document.getElementById("restart");
if (restartBtn) restartBtn.addEventListener("click", () => showChapter(0));

const snowLayer = document.getElementById("snowLayer");
if (snowLayer) {
  const flakes = ["❄", "✧", "·", "♡"];
  for (let i = 0; i < 28; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[i % flakes.length];
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${10 + Math.random() * 12}px`;
    flake.style.animationDuration = `${7 + Math.random() * 9}s`;
    flake.style.animationDelay = `${Math.random() * 8}s`;
    snowLayer.appendChild(flake);
  }
}

const photoModal = document.getElementById("photoModal");
const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalCopy = document.getElementById("modalCopy");
const closePhoto = document.getElementById("closePhoto");

document.querySelectorAll(".memory-card").forEach((card) => {
  card.addEventListener("click", () => {
    modalImg.src = card.dataset.photo || "";
    modalTitle.textContent = card.dataset.title || "";
    modalCopy.textContent = card.dataset.copy || "";
    photoModal.classList.add("open");
    photoModal.setAttribute("aria-hidden", "false");
  });
});

function hideModal() {
  photoModal.classList.remove("open");
  photoModal.setAttribute("aria-hidden", "true");
}
if (closePhoto) closePhoto.addEventListener("click", hideModal);
if (photoModal) {
  photoModal.addEventListener("click", (e) => {
    if (e.target === photoModal) hideModal();
  });
}

const spotifyEmbed = document.getElementById("spotifyEmbed");
if (spotifyEmbed && SPOTIFY_TRACK_ID.trim() !== "") {
  spotifyEmbed.innerHTML = `<iframe src="https://open.spotify.com/embed/track/${SPOTIFY_TRACK_ID.trim()}?utm_source=generator" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
}

const letterParagraphs = [
  "Te amo tanto que escribirlo nunca me bastaría para describir todo lo que siento por ti. Es algo tan lindo que no quiero que nunca se acabe, algo tan majestuoso, como un sueño hecho realidad.",
  "No me importa si ya te he dicho muchas cosas lindas, porque nunca me bastarán para decirte lo mucho que tu niño te ama y te adora. Cada momento a tu lado me ha hecho darme cuenta de que contigo todo puede parecer verdadero. Y aunque el tiempo pase volando, yo quiero volar a tu lado.",
  "Quiero permanecer a tu lado y jamás irme. Déjame quedarme un poquito más a tu lado.",
  "Te amo, Dany. Eres todo mi mundo.",
  "Espero que esta Navidad esté llena de momentos bonitos para ti. Ojalá pueda seguir compartiendo muchas más navidades a tu lado, creando recuerdos y llenándonos de amor. Esta es una pequeña parte de todo lo que siento por ti."
];

const openLetterBtn = document.getElementById("openLetter");
const letterEnvelope = document.getElementById("letterEnvelope");
const letterPaper = document.getElementById("letterPaper");
const letterText = document.getElementById("letterText");

if (openLetterBtn && letterPaper && letterText) {
  openLetterBtn.addEventListener("click", () => {
    letterText.innerHTML = letterParagraphs.map((p) => `<p>${p}</p>`).join("");
    letterPaper.classList.add("visible");
    letterPaper.setAttribute("aria-hidden", "false");
    if (letterEnvelope) letterEnvelope.classList.add("opened");
    openLetterBtn.style.display = "none";
  });
}

const giftMessages = [
  "<strong>Regalo 1 · Lo que amo de ti:</strong><br>Amo tus ojitos y tu pelo, aunque también amo tu pancita, mi papita linda. 💗",
  "<strong>Regalo 2 · Lo que disfruto contigo:</strong><br>Amo sonreír siempre a tu lado y molestarnos lamiéndonos nuestras caritas. Son esas pequeñas cositas las que hacen que estar contigo sea tan lindo.",
  "<strong>Regalo 3 · Lo que deseo para nuestro futuro:</strong><br>Deseo construir una familia junto a ti. Quiero seguir compartiendo mi vida contigo y cumplir muchos sueños a tu lado. ❤️"
];

const giftReveal = document.getElementById("giftReveal");
document.querySelectorAll(".gift-box").forEach((box) => {
  box.addEventListener("click", () => {
    const idx = Number(box.dataset.gift);
    if (giftReveal && giftMessages[idx]) {
      giftReveal.innerHTML = giftMessages[idx];
      giftReveal.classList.add("show");
    }
  });
});

const openSurpriseBtn = document.getElementById("openSurprise");
const finalWish = document.getElementById("finalWish");
if (openSurpriseBtn && finalWish) {
  openSurpriseBtn.addEventListener("click", () => {
    finalWish.hidden = false;
    openSurpriseBtn.style.display = "none";
  });
}
