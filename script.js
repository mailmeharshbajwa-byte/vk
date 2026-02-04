const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noMessage = document.getElementById("noMessage");
const easterEgg = document.getElementById("easterEgg");
const hearts = document.getElementById("hearts");
const askScreen = document.getElementById("ask");
const celebrateScreen = document.getElementById("celebrate");
const lettersScreen = document.getElementById("letters");
const lettersLink = document.getElementById("lettersLink");
const modal = document.getElementById("letterModal");
const closeModal = document.getElementById("closeModal");
const letterTitle = document.getElementById("letterTitle");
const letterText = document.getElementById("letterText");
const letterImage = document.getElementById("letterImage");
const fortuneBtn = document.getElementById("fortuneBtn");
const fortuneText = document.getElementById("fortuneText");
const countdownValue = document.getElementById("countdownValue");

const noMessages = [
  "Think again...",
  "Harsh is a good girl — don't miss your girlfriend.",
  "Be honest, you already know the answer.",
  "Keshav, you'll miss your girlfriend a lot.",
  "One more try? The right answer is YES.",
];

const fortunes = [
  "You are my favorite yes.",
  "Love looks best on you.",
  "Our story is my favorite.",
  "We are the sweetest kind of forever.",
  "You + me = the softest magic.",
  "Every day with you is a tiny celebration.",
];

const easterEggMessages = [
  "Secret: you make my heart do cartwheels.",
  "Secret: you are my lucky charm.",
  "Secret: I fall for you every day.",
];

const letters = [
  {
    title: "Sunrise Promise",
    text:
      "Every sunrise feels softer because you exist. Thank you for being my calm, my laugh, and my safest place. I pick you in the quiet mornings and in the loud days too. I love the way you notice the little things and make them feel like a celebration. Being with you feels like warm light across my shoulders, and I never want to stop choosing you.",
    image: "images/photo1.jpg",
  },
  {
    title: "Coffee & Calm",
    text:
      "If love had a flavor, it would taste like our favorite coffee and feel like your hand in mine. You make ordinary moments feel like home. I love our easy silences, the silly jokes, and the way you steady me without even trying. Thank you for being my safe place and the calm I look for when everything feels busy.",
    image: "images/photo2.jpg",
  },
  {
    title: "The Softest Yes",
    text:
      "I love the way we choose each other in small ways every day. My favorite yes is still you — today, tomorrow, and always. I love the way you listen, the way you care, and the way you make me feel seen. You are my gentlest yes, my safest yes, and the best part of every day.",
    image: "images/photo3.jpg",
  },
  {
    title: "Forever My Favorite",
    text:
      "Thank you for loving me with patience and for making me laugh so hard my cheeks hurt. You are, and will always be, my favorite person. I’m so grateful for every day we get to be us — the silly, the soft, and the unforgettable. I hope you feel how loved you are, because you are my favorite everything.",
    image: "images/photo4.jpg",
  },
];

let noIndex = 0;
let dodgeCount = 0;
let easterIndex = 0;

function showLetters() {
  celebrateScreen.classList.remove("active");
  lettersScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showCelebrate() {
  askScreen.classList.remove("active");
  celebrateScreen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function moveNoButton() {
  const maxMove = Math.min(160, 20 + dodgeCount * 8);
  const x = (Math.random() * maxMove - maxMove / 2).toFixed(0);
  const y = (Math.random() * maxMove - maxMove / 2).toFixed(0);
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseenter", () => {
  dodgeCount += 1;
  moveNoButton();
});

noBtn.addEventListener("click", () => {
  noMessage.textContent = noMessages[noIndex % noMessages.length];
  noIndex += 1;
  dodgeCount += 1;
  moveNoButton();
});

yesBtn.addEventListener("click", showCelebrate);
lettersLink.addEventListener("click", showLetters);

fortuneBtn.addEventListener("click", () => {
  const pick = fortunes[Math.floor(Math.random() * fortunes.length)];
  fortuneText.textContent = pick;
});

hearts.addEventListener("click", () => {
  easterEgg.textContent = easterEggMessages[easterIndex % easterEggMessages.length];
  easterIndex += 1;
});

hearts.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    hearts.click();
  }
});

lettersScreen.addEventListener("click", (event) => {
  const card = event.target.closest(".postcard");
  if (!card) return;
  const letter = letters[Number(card.dataset.letter)];
  if (!letter) return;

  letterTitle.textContent = letter.title;
  letterText.textContent = letter.text;
  letterImage.src = letter.image;
  letterImage.alt = letter.title;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

function typewriter(element) {
  const fullText = element.textContent.trim();
  element.textContent = "";
  let index = 0;
  const tick = () => {
    element.textContent += fullText[index];
    index += 1;
    if (index < fullText.length) {
      setTimeout(tick, 35);
    }
  };
  tick();
}

function updateCountdown() {
  const now = new Date();
  const year = now.getFullYear();
  const target = new Date(`${year}-02-14T00:00:00`);
  const finalTarget = target < now ? new Date(`${year + 1}-02-14T00:00:00`) : target;
  const diff = finalTarget - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  countdownValue.textContent = `${days} days ${hours} hours ${minutes} minutes`;
}

typewriter(document.getElementById("title"));
updateCountdown();
setInterval(updateCountdown, 60000);
