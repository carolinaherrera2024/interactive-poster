/* ------------------- */
/* GET ELEMENTS */
/* ------------------- */

const dimA = document.getElementById("dimensionA");
const dimB = document.getElementById("dimensionB");

/* ------------------- */
/* LAYOUT A (original) */
/* ------------------- */

const layoutA = [
  { type: "word", text: "I THINK", top: 160, left: 140, rotate: -10 },
  { type: "word", text: "THEREFORE", top: 210, left: 120, rotate: -12 },
  { type: "word", text: "I AM", top: 260, left: 200, rotate: -8 },

  { type: "rect", top: 140, left: 40, width: 140, color: "light", rotate: -15 },
  { type: "rect", top: 180, left: 220, width: 120, color: "dark", rotate: -10 },

  { type: "rect", top: 260, left: 80, width: 130, color: "white", rotate: -12 },
  { type: "rect", top: 260, left: 260, width: 140, color: "mid", rotate: -15 },

  { type: "rect", top: 300, left: 100, width: 120, color: "dark", rotate: -15 },
  { type: "rect", top: 320, left: 220, width: 140, color: "light", rotate: -12 }

];

/* ------------------- */
/* LAYOUT B (hover) */
/* ------------------- */

const layoutB = [
  { type: "word", text: "I THINK", top: 160, left: 140, rotate: -10 },
  { type: "word", text: "THEREFORE", top: 210, left: 120, rotate: -12 },
  { type: "word", text: "I AM", top: 260, left: 200, rotate: -8 },

  { type: "circle", top: 140, left: 40, width: 140, color: "light", rotate: -15 },
  { type: "circle", top: 180, left: 220, width: 120, color: "dark", rotate: -10 },

  { type: "circle", top: 260, left: 80, width: 130, color: "white", rotate: -12 },
  { type: "circle", top: 260, left: 260, width: 140, color: "mid", rotate: -15 },

  { type: "circle", top: 300, left: 100, width: 120, color: "dark", rotate: -15 },
  { type: "circle", top: 320, left: 220, width: 140, color: "light", rotate: -12 }
];

/* ------------------- */
/* BUILD SCENE */
/* ------------------- */

function buildScene(container, layout) {
  layout.forEach(item => {
    let el;

    if (item.type === "word") {
      el = document.createElement("div");
      el.className = "word";
      el.innerText = item.text;
    }

    if (item.type === "rect") {
      el = document.createElement("div");
      el.className = "rect " + item.color;
      el.style.width = item.width + "px";
    }

    if (item.type === "circle") {
  el = document.createElement("div");
  el.className = "circle " + item.color;

  const size = 30; // 👈 match rect height (12px) but slightly bigger for visibility

  el.style.width = size + "px";
  el.style.height = size + "px";
}

    el.style.top = item.top + "px";
    el.style.left = item.left + "px";
    el.style.transform = `rotate(${item.rotate || 0}deg)`;

    container.appendChild(el);
  });
}

/* build both worlds */
buildScene(dimA, layoutA);
buildScene(dimB, layoutB);

/* ------------------- */
/* DUPLICATE FOR LOOP */
/* ------------------- */

const cloneA = dimA.cloneNode(true);
const cloneB = dimB.cloneNode(true);

dimA.parentNode.appendChild(cloneA);
dimB.parentNode.appendChild(cloneB);

const cloneA2 = dimA.cloneNode(true);
const cloneB2 = dimB.cloneNode(true);

dimA.parentNode.appendChild(cloneA2);
dimB.parentNode.appendChild(cloneB2);

/* ------------------- */
/* ANIMATION */
/* ------------------- */

let x = 0;
let y = 0;

// 🔑 dynamically measure loop size
const LOOP_SIZE = dimA.offsetWidth * 0.3;

function animate() {
  x -= 0.4;
  y += 0.4;

  dimA.style.transform = `translate(${x}px, ${y}px) rotate(-18deg)`;
  cloneA.style.transform = `translate(${x + LOOP_SIZE}px, ${y - LOOP_SIZE}px) rotate(-18deg)`;
  cloneA2.style.transform = `translate(${x + LOOP_SIZE * 2}px, ${y - LOOP_SIZE * 2}px) rotate(-18deg)`;

  dimB.style.transform = `translate(${x}px, ${y}px) rotate(-18deg)`;
  cloneB.style.transform = `translate(${x + LOOP_SIZE}px, ${y - LOOP_SIZE}px) rotate(-18deg)`;
  cloneB2.style.transform = `translate(${x + LOOP_SIZE * 2}px, ${y - LOOP_SIZE * 2}px) rotate(-18deg)`;

  // seamless loop
  if (x <= -LOOP_SIZE) {
    x += LOOP_SIZE;
    y -= LOOP_SIZE;
  }

  requestAnimationFrame(animate);
}

animate();

/* ------------------- */
/* BACKGROUND SCROLL */
/* ------------------- */

const track = document.getElementById("bgTrack");

if (track) {
  track.innerHTML += track.innerHTML;

  let scrollY = 0;
  let direction = -0.3;

  function scrollText() {
    scrollY += direction;

    if (Math.abs(scrollY) >= track.scrollHeight / 2) {
      scrollY = 0;
    }

    track.style.transform = `translateY(${scrollY}px)`;

    requestAnimationFrame(scrollText);
  }

  scrollText();

  /* hover interaction */
  const o = document.querySelector(".o-letter");

  o.addEventListener("mouseenter", () => {
    direction = 0.3; // reverse
  });

  o.addEventListener("mouseleave", () => {
    direction = -0.3; // normal
  });
}


const poster = document.querySelector(".poster");
const oLetter = document.querySelector(".o-letter");

oLetter.addEventListener("mouseenter", () => {
  poster.classList.add("alt");
});

oLetter.addEventListener("mouseleave", () => {
  poster.classList.remove("alt");
});





const hum = document.getElementById("hum");
const noise = document.getElementById("noise");

let started = false;

function fadeIn(audio, targetVolume, speed = 0.01) {
  audio.volume = 0;

  const step = () => {
    if (audio.volume < targetVolume) {
      audio.volume += speed;
      requestAnimationFrame(step);
    }
  };

  step();
}

document.addEventListener("click", () => {
  if (started) return;
  started = true;

  hum.loop = true;
  noise.loop = true;

  hum.play().catch(() => {});
  noise.play().catch(() => {});

  fadeIn(hum, 0.3);
  fadeIn(noise, 0.15);
});