const SOUNDS = [
  "sounds/foxsqueak.mp3",
  "sounds/yippie.mp3",
  "sounds/bite.mp3",
  "sounds/rat.mp3",
  "sounds/weave.mp3",
  "sounds/wololo.mp3",
  "sounds/hmm.mp3",
  "sounds/missing.mp3",
  "sounds/heartsteel.mp3",
  "sounds/raze.mp3",
  "sounds/defuse.mp3",
  "sounds/sweet.mp3",
];
const VOLUME = 0.6; // 0 is silent, 1 is full volume

// Sound played when switching pages. Use "" to turn it off.
const SWITCH_SOUND = "sounds/switch.mp3";
const SWITCH_VOLUME = 0.5;

// Click played when the mouse moves onto a button. Use "" to turn it off.
const HOVER_SOUND = "sounds/hover.wav";
const HOVER_VOLUME = 0.4;

/* =====  INFO  ===== */
const SITE = {
  siteName: "Jazzmin Soriano",
  name: "Jazzmin Khyle",
  nickname: "Leo",
  about: {
    Birthday:  ["09 / 07 / 2007"],
    Favorites: ["Colors", "Orange / Red / Blue", "Manga","Dress Up Darling","Games", "Valorant", "League of Legends", "Minecraft"],
    Hobbies:   ["Art", "Gaming", "Keyboard Collecting", "Reading", "Figure Collecting"],
    Style:     ["Grunge, Alt, Emo"],
    Course:    ["College of Information Technology and Computer Science"],
  },
  contacts: {
    Discord:   { copy: "ch.kn" },
    Facebook:  { url: "https://www.facebook.com/chkn.chikem/" },
    Instagram: { url: "https://www.instagram.com/chknbean/" },
    Email:     { copy: "jazzminkhylesoriano@gmail.com" },
  },
  projects: [
    { title: "Art of a friend", image: "https://i.postimg.cc/SSVGnhbK/Jin.png"},
    { title: "Art of my character", image: "https://i.postimg.cc/T3S9Yjzk/Rendered-Fully.jpg"},
    { title: "Commission Piece: Arbitrage", image: "https://i.postimg.cc/J7WpkqGj/arbitrage-compressed.jpg"},
    { title: "Jester Art", image: "https://i.postimg.cc/TG87FRCW/Jester-Watermarked.png"},
    { title: "Art for a friend", image: "https://i.postimg.cc/sXP9ckvq/Racoons-are-glorified-rats-compressed.jpg"},
    { title: "Commission Piece: Cargo Chaos", image: "https://i.postimg.cc/zXGSCP5F/Cargo-Chaos-compressed.jpg"},
  ],
};
/* =============================== */

const $ = (s, el = document) => el.querySelector(s);
const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);

document.querySelectorAll("[data-bind]").forEach(el => {
  el.textContent = SITE[el.dataset.bind];
});
document.title = `${SITE.siteName} | Portfolio`;

document.fonts.ready.then(() => {
  document.querySelectorAll("[data-fit]").forEach(t => {
    if (t.getComputedTextLength() > +t.dataset.fit) {
      t.setAttribute("textLength", t.dataset.fit);
      t.setAttribute("lengthAdjust", "spacingAndGlyphs");
    }
  });
});

// Arrow strips
document.querySelectorAll(".chevrons").forEach(strip => {
  const pointRight = strip.classList.contains("right");
  const right = pointRight || strip.classList.contains("down");
  const shape = right
    ? "0,0 22,0 50,31 22,62 0,62 28,31"
    : "0,31 28,0 50,0 22,31 50,62 28,62";
  const tiles = Array.from({ length: 70 }, (_, i) =>
    `<polygon points="${shape}" transform="translate(${i * 44} 0)"/>`
  ).join("");
  strip.innerHTML = `<svg width="3100" height="62">${tiles}</svg>`;
});

// Scale the 1240x696 design to fit, and let backgrounds fill the rest of the window
function fit() {
  const scale = Math.min(innerWidth / 1240, innerHeight / 696);
  const stage = $("#stage").style;
  stage.setProperty("--scale", scale);
  stage.setProperty("--ex", `${Math.max(0, (innerWidth / scale - 1240) / 2)}px`);
  stage.setProperty("--ey", `${Math.max(0, (innerHeight / scale - 696) / 2)}px`);
}
addEventListener("resize", fit);
fit();

// About
let openTopic = null;
function showTopic(key) {
  openTopic = key === openTopic ? null : key;
  $("#about").classList.toggle("open", !!openTopic);
  document.querySelectorAll(".topic").forEach(b => {
    const on = b.textContent === openTopic;
    b.classList.toggle("active", on);
    b.setAttribute("aria-expanded", on);
  });
  const lines = openTopic ? SITE.about[openTopic] : [];
  $("#detail").replaceChildren(
    ...lines.map(text =>
      make("p", { textContent: text, className: text.length > 18 ? "long" : "" })
    )
  );
}

Object.keys(SITE.about).forEach((key, i) => {
  const b = make("button", { className: "topic", textContent: key, type: "button" });
  b.style.setProperty("--i", i);
  b.setAttribute("aria-expanded", false);
  b.onclick = () => showTopic(key);
  $("#topics").append(b);
});
// Name changes to nickname while hovered (or focused / tapped)
const nameTitle = $("#about-name");
const showName = nick => (nameTitle.textContent = nick ? SITE.nickname : SITE.name);
nameTitle.tabIndex = 0;
nameTitle.addEventListener("pointerenter", () => showName(true));
nameTitle.addEventListener("pointerleave", () => showName(false));
nameTitle.addEventListener("focus", () => showName(true));
nameTitle.addEventListener("blur", () => showName(false));
showName(false);

// Contact wedges aligned with their slopes
const PANELS = {
  Discord:   ["44px 133px,439px 228px,409px 335px,22px 340px", 229, 262, 7],
  Facebook:  ["795px 222px,1189px 118px,1217px 325px,808px 328px", 1010, 247, -7],
  Instagram: ["23px 383px,416px 380px,451px 483px,50px 590px", 239, 458, -7],
  Email:     ["803px 376px,1218px 369px,1195px 576px,792px 480px", 1008, 460, 7],
};

function shaped(cls, [points, x, y]) {
  const el = make("div", { className: cls });
  el.style.cssText = `--shape:polygon(${points});--cx:${x}px;--cy:${y}px`;
  return el;
}

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2200);
}

Object.entries(PANELS).forEach(([key, panel]) => {
  const wrap = shaped("contact", panel);
  wrap.style.setProperty("--r", panel[3] + "deg");
  const b = make("button", { type: "button" });
  b.append(make("span", { textContent: key }));
  b.onclick = async () => {
    const { url, copy } = SITE.contacts[key];
    if (url) {
      return url.startsWith("mailto:")
        ? location.assign(url)
        : window.open(url, "_blank", "noopener");
    }
    try {
      await navigator.clipboard.writeText(copy);
      toast(`Copied ${key}: ${copy}`);
    } catch {
      toast(`${key}: ${copy}`);
    }
  };
  wrap.append(b);
  $("#contacts").append(wrap);
});

// Projects
const SLOTS = [
  ["464px 20px,812px 39px,753px 321px,405px 302px", 609, 170],
  ["872px 20px,1220px 39px,1161px 321px,813px 302px", 1017, 170],
  ["416px 366px,764px 385px,705px 667px,357px 648px", 561, 516],
  ["824px 359px,1172px 378px,1113px 660px,765px 641px", 969, 509],
];

const pages = Math.max(1, Math.ceil(SITE.projects.length / 4));
let page = 0;

function showPage(step = 0) {
  page = (page + step + pages) % pages;
  $("#cards").replaceChildren(
    ...SITE.projects.slice(page * 4, page * 4 + 4).map((p, i) => {
      const globalIndex = page * 4 + i;
      const card = shaped("card", SLOTS[i]);
      const a = make("a", {
        href: "#projects",
        onclick: e => {
          e.preventDefault();
          openGallery(globalIndex);
        }
      });
      if (p.image) {
        const [, x, y] = SLOTS[i];
        const img = make("img", { src: p.image, alt: "" });
        img.style.cssText = `position:absolute;left:${x - 210}px;top:${y - 155}px;width:420px;height:310px;object-fit:cover`;
        a.append(img);
        a.addEventListener("pointerenter", () => (img.style.opacity = 0.25));
        a.addEventListener("pointerleave", () => (img.style.opacity = 1));
      }
      const label = make("span", { textContent: p.title });
      label.style.position = "absolute";
      a.append(label);
      card.append(a);
      return card;
    })
  );
  $("#page").textContent = `${page + 1} / ${pages}`;
}

$(".prev").onclick = () => showPage(-1);
$(".next").onclick = () => showPage(1);
showPage();

// gallery modal
const galleryEl = $("#gallery");
const galleryImg = $("#gallery-img");
const galleryCaption = $("#gallery-caption");
const galleryLink = $("#gallery-link");
let galleryIndex = 0;

function renderGalleryItem(idx) {
  const count = SITE.projects.length;
  if (!count || !galleryEl) return;
  galleryIndex = (idx + count) % count;
  const item = SITE.projects[galleryIndex];

  galleryImg.src = item.image || "";
  galleryImg.alt = item.title || `Project ${galleryIndex + 1}`;
  galleryImg.style.display = item.image ? "block" : "none";

  const extraNote = item.caption ? ` - ${item.caption}` : "";
  galleryCaption.textContent = `${item.title || "Untitled"} (${galleryIndex + 1} / ${count})${extraNote}`;

  if (item.url) {
    galleryLink.href = item.url;
    galleryLink.hidden = false;
  } else {
    galleryLink.hidden = true;
  }
}

function openGallery(idx) {
  renderGalleryItem(idx);
  if (galleryEl) galleryEl.hidden = false;
}

function closeGallery() {
  if (galleryEl) galleryEl.hidden = true;
}

$(".gallery-close")?.addEventListener("click", closeGallery);
$(".gallery-nav.prev")?.addEventListener("click", () => renderGalleryItem(galleryIndex - 1));
$(".gallery-nav.next")?.addEventListener("click", () => renderGalleryItem(galleryIndex + 1));
galleryEl?.addEventListener("click", e => {
  if (e.target === galleryEl) closeGallery();
});

// Extra button: play a random sound and stay on the home screen
const player = new Audio();
let lastSound = -1;
function playRandomSound() {
  if (!SOUNDS.length) return;
  let i = Math.floor(Math.random() * SOUNDS.length);
  // never the same sound twice in a row
  if (SOUNDS.length > 1 && i === lastSound) i = (i + 1) % SOUNDS.length;
  lastSound = i;
  player.src = SOUNDS[i];
  player.volume = VOLUME;
  player.play().catch(err => {
    if (err.name !== "AbortError") console.warn(`Could not play ${SOUNDS[i]}`, err);
  });
}
document.querySelectorAll('a[href="#extra"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    playRandomSound();
  });
});

// Direct screen switching without slide scrolling
const screens = [...document.querySelectorAll(".screen:not(#extra)")];

/* ===== PAGE TRANSITION (edit the speed here) ===== */
const SPEED = 1; // 1 = normal, 1.5 = slower, 0.7 = faster
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

// three jagged slashes that sweep across the window
const wipe = make("div", { id: "wipe" });
wipe.setAttribute("aria-hidden", "true");
wipe.append(make("div"), make("div"), make("div"));
document.body.append(wipe);

let current = -1;
let swapTimer, wipeRun = 0;

function playWipe(direction, swap) {
  const run = ++wipeRun;
  const total = 1000;
  wipe.classList.add("on");
  const done = [...wipe.children].map((layer, i) => {
    layer.getAnimations().forEach(a => a.cancel());
    const enter = i * 90;
    const leave = 540 + (2 - i) * 80; // top layer leaves first
    const at = x => `translateX(${x * direction}%) skewX(-8deg)`;
    return layer.animate([
      { transform: at(135), offset: 0 },
      { transform: at(135), offset: enter / total, easing: "cubic-bezier(.2,.8,.2,1)" },
      { transform: at(0), offset: (enter + 260) / total },
      { transform: at(0), offset: leave / total, easing: "cubic-bezier(.7,0,.8,.3)" },
      { transform: at(-135), offset: (leave + 300) / total },
      { transform: at(-135), offset: 1 },
    ], { duration: total * SPEED, fill: "both" }).finished;
  });
  clearTimeout(swapTimer);
  swapTimer = setTimeout(swap, 480 * SPEED); // change page while fully covered
  Promise.all(done)
    .then(() => { if (run === wipeRun) wipe.classList.remove("on"); })
    .catch(() => {}); // cancelled because another switch started
}

// pieces of the new page slam in one after another
function animateIn(screen, delay) {
  if (reduceMotion.matches) return;
  const pop = (selector, from, start = 0, gap = 70) =>
    screen.querySelectorAll(selector).forEach((el, i) => {
      el.animate([{ ...from, opacity: 0 }, { opacity: 1, offset: 0.4 }, {}], {
        duration: 420 * SPEED,
        delay: (delay + start + i * gap) * SPEED,
        easing: "cubic-bezier(.2,1.6,.4,1)",
        fill: "backwards",
      });
    });
  pop("svg.art", { translate: "-90px -40px", scale: "1.25" });
  pop("img.art", { translate: "0 90px", scale: "1.08" }, 40);
  pop("#about-name", { scale: "1.8", rotate: "-8deg" }, 60);
  pop(".menu-btn", { translate: "450px 0", rotate: "10deg" }, 80);
  pop(".topic", { translate: "-350px 0", rotate: "-10deg" }, 100);
  pop(".contact", { scale: "0.3", rotate: "12deg" }, 100);
  pop(".card", { translate: "300px -120px", rotate: "12deg" }, 80);
  pop(".arrow", { scale: "2.2" }, 220);
  pop(".back", { translate: "-300px 0", rotate: "-12deg" }, 260);
}

// Page switch sound
const switchPlayer = SWITCH_SOUND ? new Audio(SWITCH_SOUND) : null;
function playSwitchSound() {
  if (!switchPlayer) return;
  switchPlayer.volume = SWITCH_VOLUME;
  switchPlayer.currentTime = 0; // restart if you switch quickly
  switchPlayer.play().catch(err => {
    if (err.name !== "AbortError") console.warn("Could not play the switch sound", err);
  });
}

// Button hover click
const hoverPlayer = HOVER_SOUND ? new Audio(HOVER_SOUND) : null;
document.addEventListener("pointerover", e => {
  if (!hoverPlayer || e.pointerType !== "mouse") return;
  const button = e.target.closest("a, button");
  // ignore movement between parts of the same button
  if (!button || button.contains(e.relatedTarget)) return;
  hoverPlayer.volume = HOVER_VOLUME;
  hoverPlayer.currentTime = 0;
  // browsers block sound until the first click or key press, so ignore that error
  hoverPlayer.play().catch(() => {});
});

// Screen switching
function route() {
  const index = Math.max(0, screens.findIndex(s => "#" + s.id === location.hash));
  const first = current === -1;
  if (index === current) return;
  const direction = index === 0 ? -1 : 1; // going home sweeps the other way
  current = index;
  if (!first) {
    player.pause(); // stop any silly sound still playing
    playSwitchSound();
  }

  const swap = () => {
    screens.forEach((s, i) => {
      const active = i === index;
      s.classList.toggle("active", active);
      s.inert = !active;
    });
    if (screens[index].id !== "about" && openTopic) showTopic(openTopic);
    animateIn(screens[index], first ? 0 : 140);
  };

  if (first || reduceMotion.matches) swap();
  else playWipe(direction, swap);
}

addEventListener("hashchange", route);
addEventListener("keydown", e => {
  if (galleryEl && !galleryEl.hidden) {
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") renderGalleryItem(galleryIndex - 1);
    if (e.key === "ArrowRight") renderGalleryItem(galleryIndex + 1);
    return;
  }
  const here = location.hash;
  if (e.key === "Escape") openTopic ? showTopic(openTopic) : (location.hash = "#home");
  if (here === "#projects" && e.key === "ArrowLeft") showPage(-1);
  if (here === "#projects" && e.key === "ArrowRight") showPage(1);
});

route();