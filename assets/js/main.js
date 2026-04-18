/* ------------------------------------------------------------------
   Journex — motion layer (GSAP + ScrollTrigger)
------------------------------------------------------------------ */
(() => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typeof gsap !== "undefined" && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ---------- Cursor dot ---------- */
  const dot = document.querySelector(".cursor-dot");
  if (dot && !prefersReduced) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; });
    const raf = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      requestAnimationFrame(raf);
    };
    raf();
    document.querySelectorAll("a, button, .review, .community__card").forEach((el) => {
      el.addEventListener("mouseenter", () => dot.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => dot.classList.remove("is-hover"));
    });
  }

  /* ---------- Nav hide on scroll down ---------- */
  const nav = document.querySelector(".nav");
  if (nav) {
    let last = 0;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (y > 120 && y > last) nav.classList.add("is-hidden");
      else nav.classList.remove("is-hidden");
      last = y;
    }, { passive: true });
  }

  if (prefersReduced || typeof gsap === "undefined") return;

  /* ---------- Hero staggered word reveal ---------- */
  const heroWords = document.querySelectorAll(".hero__title .word > span");
  if (heroWords.length) {
    gsap.set(heroWords, { yPercent: 110 });
    gsap.to(heroWords, {
      yPercent: 0,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.06,
      delay: 0.15,
    });
  }

  /* ---------- Generic reveal ---------- */
  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%" },
    });
  });

  /* ---------- Hero phone stack parallax ---------- */
  const heroStack = document.querySelector(".hero__stack");
  if (heroStack) {
    const primary = heroStack.querySelector(".phone--primary");
    const secondary = heroStack.querySelector(".phone--secondary");
    if (primary) {
      gsap.fromTo(primary, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "expo.out", delay: 0.2 });
      gsap.to(primary, {
        yPercent: -10, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.6 },
      });
    }
    if (secondary) {
      gsap.fromTo(secondary, { y: 60, opacity: 0 }, { y: 0, opacity: 0.95, duration: 1.3, ease: "expo.out", delay: 0.35 });
      gsap.to(secondary, {
        yPercent: -20, rotate: 9, ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
      });
    }
  }

  /* ---------- Gallery items reveal + subtle parallax ---------- */
  gsap.utils.toArray(".gallery__item").forEach((item, i) => {
    const phone = item.querySelector(".phone");
    if (phone) {
      gsap.fromTo(phone,
        { y: 40 },
        {
          y: -40, ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }
  });

  /* ---------- Nutrition phone stack parallax ---------- */
  const nutStack = document.querySelector(".nutrition__stack");
  if (nutStack) {
    const p = nutStack.querySelector(".phone--primary");
    const s = nutStack.querySelector(".phone--secondary");
    if (p) gsap.fromTo(p, { y: 40, opacity: 0.4 }, {
      y: 0, opacity: 1,
      ease: "none",
      scrollTrigger: { trigger: ".nutrition", start: "top 85%", end: "center 55%", scrub: 0.6 },
    });
    if (s) gsap.fromTo(s, { y: 80, opacity: 0 }, {
      y: 0, opacity: 0.95,
      ease: "none",
      scrollTrigger: { trigger: ".nutrition", start: "top 75%", end: "center 60%", scrub: 0.6 },
    });
  }

  /* ---------- Community chat phone float ---------- */
  const commPhone = document.querySelector(".community__cardphone .phone");
  if (commPhone) {
    gsap.to(commPhone, {
      y: -30, ease: "none",
      scrollTrigger: { trigger: ".community", start: "top bottom", end: "bottom top", scrub: 1 },
    });
  }

  /* ---------- Scrubbing text reveal ---------- */
  document.querySelectorAll(".scrub").forEach((el) => {
    const words = el.querySelectorAll(".w");
    if (!words.length) return;
    gsap.to(words, {
      opacity: 1,
      stagger: 0.02,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        end: "bottom 55%",
        scrub: 0.8,
      },
    });
  });

  /* ---------- Community title pop ---------- */
  const commTitle = document.querySelector(".community__title");
  if (commTitle) {
    gsap.from(commTitle, {
      opacity: 0, y: 40, duration: 1.4, ease: "expo.out",
      scrollTrigger: { trigger: commTitle, start: "top 85%" },
    });
  }

  /* ---------- Community cards stagger ---------- */
  gsap.utils.toArray(".community__card").forEach((card, i) => {
    gsap.from(card, {
      opacity: 0, y: 40,
      duration: 1, ease: "expo.out",
      delay: (i % 4) * 0.06,
      scrollTrigger: { trigger: card, start: "top 88%" },
    });
  });

  /* ---------- Review carousel controls ---------- */
  const track = document.querySelector(".reviews__track");
  const prev = document.querySelector(".reviews__ctrl [data-dir='prev']");
  const next = document.querySelector(".reviews__ctrl [data-dir='next']");
  if (track && prev && next) {
    const step = () => track.querySelector(".review")?.getBoundingClientRect().width + 20 || 400;
    prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => track.scrollBy({ left:  step(), behavior: "smooth" }));
  }

  /* ---------- Reviews stagger on enter ---------- */
  gsap.utils.toArray(".review").forEach((el, i) => {
    gsap.from(el, {
      opacity: 0, y: 30,
      duration: 1, ease: "expo.out",
      delay: (i % 3) * 0.08,
      scrollTrigger: { trigger: ".reviews", start: "top 75%" },
    });
  });

  /* ---------- CTA title split ---------- */
  const ctaTitle = document.querySelector(".cta__title");
  if (ctaTitle) {
    gsap.from(ctaTitle, {
      opacity: 0, y: 40, duration: 1.3, ease: "expo.out",
      scrollTrigger: { trigger: ".cta", start: "top 80%" },
    });
  }

  /* ---------- Footer brand ---------- */
  const fbrand = document.querySelector(".footer__brand");
  if (fbrand) {
    gsap.from(fbrand, {
      opacity: 0, y: 30, duration: 1.1, ease: "expo.out",
      scrollTrigger: { trigger: fbrand, start: "top 90%" },
    });
  }
})();
