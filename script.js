const CONFIG = {
  name: "[NAME]",
  message:
    "Semoga hari kasih sayangmu dipenuhi cinta yang hangat, tawa yang tulus, dan momen manis yang tak terlupakan.",
  images: [
    "assets/images/memory-1.svg",
    "assets/images/memory-2.svg",
    "assets/images/memory-3.svg"
  ]
};

const opening = document.getElementById("opening");
const messageScreen = document.getElementById("message-screen");
const openBtn = document.getElementById("open-surprise");
const nameEl = document.getElementById("birthday-name");
const messageEl = document.getElementById("birthday-message");
const heartsContainer = document.getElementById("floating-hearts");
const sparklesContainer = document.getElementById("sparkles");
const dotGridEl = document.getElementById("dot-grid");
const messageWrap = document.querySelector(".message-wrap");
const images = [
  document.getElementById("img-1"),
  document.getElementById("img-2"),
  document.getElementById("img-3")
];

const media = {
  smallPhone: window.matchMedia("(max-width: 480px)"),
  touch: window.matchMedia("(hover: none) and (pointer: coarse)")
};

let heartBreatheStarted = false;

function applyConfig() {
  nameEl.textContent = CONFIG.name;
  messageEl.textContent = CONFIG.message;
  CONFIG.images.forEach((src, i) => {
    if (images[i]) images[i].src = src;
  });
}

function createHearts() {
  const hearts = [];
  const heartCount = media.smallPhone.matches ? 10 : 18;

  for (let i = 0; i < heartCount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.innerHTML = "&#10084;";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${58 + Math.random() * 42}%`;
    heartsContainer.appendChild(heart);
    hearts.push(heart);
  }

  anime({
    targets: hearts,
    translateY: () => -anime.random(media.smallPhone.matches ? 140 : 200, media.smallPhone.matches ? 350 : 520),
    translateX: () => anime.random(media.smallPhone.matches ? -36 : -70, media.smallPhone.matches ? 36 : 70),
    scale: () => anime.random(68, 120) / 100,
    opacity: [
      { value: 0, duration: 0 },
      { value: media.smallPhone.matches ? 0.75 : 0.9, duration: 900 },
      { value: 0, duration: 1200 }
    ],
    easing: "easeInOutQuad",
    duration: () => anime.random(media.smallPhone.matches ? 3600 : 3200, media.smallPhone.matches ? 5800 : 5200),
    delay: anime.stagger(media.smallPhone.matches ? 320 : 220, { start: 120 }),
    loop: true
  });
}

function createSparkles() {
  const sparkles = [];
  const sparkleCount = media.smallPhone.matches ? 14 : 24;

  for (let i = 0; i < sparkleCount; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparklesContainer.appendChild(sparkle);
    sparkles.push(sparkle);
  }

  anime.set(sparkles, {
    scale: 0.78,
    opacity: 0.25
  });
}

function createDotGrid() {
  if (!dotGridEl) return;
  dotGridEl.innerHTML = "";

  const cols = 13;
  const rows = 13;
  const mix = (a, b, t) => Math.round(a + (b - a) * t);
  const heartMap = [
    "0000000000000",
    "0001100011000",
    "0011110111110",
    "0111111111111",
    "0111111111111",
    "0111111111111",
    "0011111111110",
    "0001111111100",
    "0000111111000",
    "0000011110000",
    "0000001100000",
    "0000001000000",
    "0000000000000"
  ];

  const isHeartCell = (r, c) => heartMap[r][c] === "1";
  const isBlendCell = (r, c) => {
    for (let rr = Math.max(0, r - 1); rr <= Math.min(rows - 1, r + 1); rr += 1) {
      for (let cc = Math.max(0, c - 1); cc <= Math.min(cols - 1, c + 1); cc += 1) {
        if (isHeartCell(rr, cc)) return true;
      }
    }
    return false;
  };

  for (let i = 0; i < cols * rows; i++) {
    const dot = document.createElement("span");
    dot.className = "dot dot--outer";
    const col = i % cols;
    const row = Math.floor(i / cols);
    const centerDx = (col - (cols - 1) / 2) / ((cols - 1) / 2);
    const centerDy = (row - (rows - 1) / 2) / ((rows - 1) / 2);
    const centerDist = Math.min(1, Math.sqrt(centerDx * centerDx + centerDy * centerDy) / Math.sqrt(2));

    let heartStrength = 0.08;
    if (isHeartCell(row, col)) {
      dot.classList.add("dot--heart");
      dot.classList.remove("dot--outer");
      heartStrength = 0.98;
    } else if (isBlendCell(row, col)) {
      dot.classList.add("dot--blend");
      heartStrength = 0.48;
    }

    // Dreamy neon palette: deep plum outer -> bright pink heart with smooth ring.
    const baseR = Math.round(96 + (146 - 96) * centerDist);
    const baseG = Math.round(30 + (62 - 30) * centerDist);
    const baseB = Math.round(99 + (132 - 99) * centerDist);
    const r = mix(baseR, 245, heartStrength);
    const g = mix(baseG, 124, heartStrength);
    const b = mix(baseB, 201, heartStrength);

    dot.style.background = `rgb(${r},${g},${b})`;
    dot.dataset.heartStrength = heartStrength.toFixed(3);
    dotGridEl.appendChild(dot);
  }
}

function introAnimation() {
  anime.timeline({ easing: "easeOutCubic", duration: 900 }).add({
    targets: ".eyebrow",
    opacity: [0, 1],
    translateY: [14, 0]
  }).add(
    {
      targets: ".title",
      opacity: [0, 1],
      translateY: [26, 0]
    },
    "-=530"
  ).add(
    {
      targets: ".surprise-btn",
      opacity: [0, 1],
      translateY: [20, 0],
      scale: [0.95, 1]
    },
    "-=560"
  );
}

function bindButtonHover() {
  const animateIn = () => {
    anime({
      targets: openBtn,
      scale: media.smallPhone.matches ? 1.02 : 1.05,
      translateY: -2,
      duration: 280,
      easing: "easeOutQuad"
    });
  };

  const animateOut = () => {
    anime({
      targets: openBtn,
      scale: 1,
      translateY: 0,
      duration: 280,
      easing: "easeOutQuad"
    });
  };

  openBtn.addEventListener("mouseenter", animateIn);
  openBtn.addEventListener("mouseleave", animateOut);
  openBtn.addEventListener("touchstart", animateIn, { passive: true });
  openBtn.addEventListener("touchend", animateOut, { passive: true });
}

function bindGalleryHover() {
  const isTouch = media.touch.matches;

  document.querySelectorAll("[data-polaroid]").forEach((card) => {
    const animateIn = () => {
      anime({
        targets: card,
        translateY: isTouch ? -4 : -10,
        rotate: anime.random(-2, 2),
        scale: isTouch ? 1.015 : 1.03,
        duration: isTouch ? 300 : 350,
        easing: "easeOutQuad"
      });
    };

    const animateOut = () => {
      anime({
        targets: card,
        translateY: 0,
        rotate: 0,
        scale: 1,
        duration: isTouch ? 300 : 350,
        easing: "easeOutQuad"
      });
    };

    card.addEventListener("mouseenter", animateIn);
    card.addEventListener("mouseleave", animateOut);
    card.addEventListener("touchstart", animateIn, { passive: true });
    card.addEventListener("touchend", animateOut, { passive: true });
  });
}

function createLoveBurst(originX = 50, originY = 18) {
  const burst = [];
  const count = media.smallPhone.matches ? 9 : 14;

  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.innerHTML = "&#10084;";
    heart.style.left = `${originX}%`;
    heart.style.top = `${originY}%`;
    heart.style.fontSize = `${anime.random(12, 24)}px`;
    heart.style.opacity = "0";
    messageScreen.appendChild(heart);
    burst.push(heart);
  }

  anime({
    targets: burst,
    translateX: () => anime.random(-120, 120),
    translateY: () => -anime.random(40, 180),
    rotate: () => anime.random(-30, 30),
    scale: [0.5, 1.05],
    opacity: [0, 0.9, 0],
    easing: "easeOutCubic",
    duration: () => anime.random(900, 1400),
    delay: anime.stagger(42),
    complete: () => {
      burst.forEach((heart) => heart.remove());
    }
  });
}

function prepareScrollStates() {
  anime.set(".message-card", { opacity: 0, translateY: 24, scale: 0.97 });
  anime.set(".gallery .polaroid", { opacity: 0, translateY: 26, scale: 0.96 });
  anime.set(".dot-grid-section", { opacity: 0 });
  anime.set(".dot", { scale: 0.9, opacity: 0 });
  anime.set(".final-message", { opacity: 0, translateY: 20 });
}

function startHeartBreathe() {
  if (heartBreatheStarted) return;
  heartBreatheStarted = true;

  anime.timeline({
    duration: 1850,
    easing: "easeInOutSine",
    direction: "alternate",
    loop: true
  }).add({
    targets: ".dot.dot--outer",
    scale: [0.62, 0.7],
    opacity: [0.22, 0.36],
    delay: anime.stagger(16, { grid: [13, 13], from: "center" })
  }, 0).add({
    targets: ".dot.dot--blend",
    scale: [0.82, 1.08],
    opacity: [0.42, 0.75],
    delay: anime.stagger(20, { grid: [13, 13], from: "center" })
  }, 0).add({
    targets: ".dot.dot--heart",
    scale: [0.94, 1.38],
    opacity: [0.76, 1],
    boxShadow: [
      "0 0 6px rgba(245, 120, 193, 0.35)",
      "0 0 22px rgba(245, 120, 193, 0.78)"
    ],
    delay: anime.stagger(24, { grid: [13, 13], from: "center" })
  }, 0).add({
    targets: ".sparkle",
    scale: [0.75, 1.26],
    opacity: [0.18, 0.82],
    delay: anime.stagger(26),
    duration: 1550
  }, 60).add({
    targets: ".final-message h3",
    letterSpacing: ["-0.01em", "0.02em"],
    textShadow: [
      "0 8px 28px rgba(242, 125, 188, 0.24)",
      "0 10px 40px rgba(242, 125, 188, 0.55)"
    ],
    scale: [1, 1.024],
    duration: 1850
  }, 0);
}

function setupScrollAnimations() {
  const observed = [
    document.querySelector(".message-card"),
    document.querySelector(".gallery"),
    document.querySelector(".dot-grid-section"),
    document.querySelector(".final-message")
  ].filter(Boolean);

  if (observed.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const target = entry.target;
        if (target.dataset.animated === "true") {
          observer.unobserve(target);
          return;
        }

        target.dataset.animated = "true";

        if (target.classList.contains("message-card")) {
          anime({
            targets: target,
            keyframes: [
              { opacity: 0, scale: 0.97, translateY: 24, duration: 0 },
              { opacity: 1, scale: 1.015, translateY: 0, duration: 480 },
              { scale: 1, duration: 260 }
            ],
            easing: "easeOutCubic"
          });
          createLoveBurst(50, 20);
        }

        if (target.classList.contains("gallery")) {
          anime
            .timeline({ easing: "easeOutQuad" })
            .add({
              targets: ".gallery .polaroid",
              opacity: [0, 1],
              translateY: [26, 0],
              scale: [0.94, 1],
              delay: anime.stagger(130, { from: "center" }),
              duration: 700
            })
            .add({
              targets: ".gallery .polaroid",
              rotate: () => anime.random(-2, 2),
              duration: 280
            }, "-=200");
        }

        if (target.classList.contains("dot-grid-section")) {
          const gridOpts = { grid: [13, 13], from: "center" };
          anime({
            targets: ".dot-grid-section",
            opacity: [0, 1],
            duration: 500,
            easing: "easeOutQuad"
          });

          anime({
            targets: ".dot.dot--outer",
            opacity: [0, 0.3],
            scale: [0.74, 0.64],
            duration: 820,
            delay: anime.stagger(40, gridOpts),
            easing: "easeOutQuad"
          });

          anime({
            targets: ".dot.dot--blend",
            scale: anime.stagger([1.16, 0.8], gridOpts),
            opacity: [0, 0.72],
            delay: anime.stagger(72, gridOpts),
            duration: 980,
            easing: "easeInOutQuad"
          });

          anime({
            targets: ".dot.dot--heart",
            scale: anime.stagger([1.45, 0.94], gridOpts),
            opacity: [0, 1],
            delay: anime.stagger(88, gridOpts),
            duration: 1020,
            easing: "easeInOutQuad"
          });

          anime({
            targets: ".dot.dot--heart",
            boxShadow: [
              "0 0 0 rgba(245, 116, 186, 0)",
              "0 0 16px rgba(245, 116, 186, 0.62)",
              "0 0 0 rgba(245, 116, 186, 0)"
            ],
            duration: 1800,
            easing: "easeInOutSine"
          });

          startHeartBreathe();
        }

        if (target.classList.contains("final-message")) {
          anime({
            targets: target,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 620,
            easing: "easeOutCubic"
          });
          createLoveBurst(50, 72);
        }

        observer.unobserve(target);
      });
    },
    {
      root: null,
      rootMargin: "0px 0px -10% 0px",
      threshold: [0.2, 0.45, 0.7]
    }
  );

  observed.forEach((section) => observer.observe(section));
}

function revealMessageSection() {
  openBtn.disabled = true;

  anime
    .timeline({ easing: "easeInOutQuad", duration: 780 })
    .add({
      targets: ".opening-content",
      opacity: [1, 0],
      translateY: [0, -18]
    })
    .add(
      {
        targets: opening,
        opacity: [1, 0],
        duration: 680,
        complete: () => {
          opening.classList.remove("is-active");
          messageScreen.classList.add("is-active");
          messageScreen.setAttribute("aria-hidden", "false");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
      "-=420"
    )
    .add(
      {
        targets: messageScreen,
        opacity: [0, 1],
        duration: media.smallPhone.matches ? 640 : 760,
        complete: () => createLoveBurst(50, 18)
      },
      "+=20"
    )
    .add({
      targets: ".opening-content",
      duration: 1
    });
}

function init() {
  if (typeof anime !== "function") {
    console.error("Anime.js failed to load.");
    openBtn.addEventListener("click", () => {
      opening.classList.remove("is-active");
      messageScreen.classList.add("is-active");
      messageScreen.setAttribute("aria-hidden", "false");
    });
    return;
  }

  applyConfig();
  createHearts();
  createSparkles();
  createDotGrid();
  prepareScrollStates();
  setupScrollAnimations();
  introAnimation();
  bindButtonHover();
  bindGalleryHover();

  openBtn.addEventListener("click", revealMessageSection);
}

window.addEventListener("DOMContentLoaded", init);
