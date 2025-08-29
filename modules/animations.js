/* =========================
   HERO: idle float (loop)
   ========================= */
export function initHeroAnimations() {
  if (typeof gsap === "undefined") return;
  gsap.to(".hero-model-image", {
    y: "-18px",
    duration: 3.2,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
  });
}

/* =========================
   HERO: intro on first load
   ========================= */
export function initHeroIntro() {
  if (typeof gsap === "undefined") return;

  gsap.set(".hero-title", { yPercent: 12, opacity: 0 });
  gsap.set(".hero-model-image", {
    scale: 0.85,
    rotate: -4,
    filter: "drop-shadow(0 0 0 rgba(255,255,255,0))",
  });
  gsap.set(".hero-paragraph", { y: 20, opacity: 0 });
  gsap.set(".hero-cta", { y: 28, opacity: 0 });

  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.to(".hero-title", { yPercent: 0, opacity: 1, duration: 0.8 })
    .to(
      ".hero-model-image",
      {
        scale: 1.08,
        rotate: 0,
        duration: 0.55,
        filter: "drop-shadow(0 0 60px rgba(255,255,255,0.55))",
      },
      "-=0.45"
    )
    .to(
      ".hero-model-image",
      {
        scale: 1.0,
        duration: 0.5,
        filter: "drop-shadow(0 0 35px rgba(255,255,255,0.35))",
      },
      "-=0.15"
    )
    .to(".hero-paragraph", { y: 0, opacity: 1, duration: 0.6 }, "-=0.2")
    .to(".hero-cta", { y: 0, opacity: 1, duration: 0.6 }, "-=0.35");
}

/* =====================================================
   SCROLL ANIMS (parallax, headings, generic card reveal)
   ===================================================== */
export function initScrollAnimations() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.to(".hero-title", {
    yPercent: -8,
    scale: 1.04,
    ease: "none",
    scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.5 }
  });
  gsap.to(".hero-model-image", {
    yPercent: -18,
    ease: "none",
    scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.5 }
  });

  gsap.set("section h2", { opacity: 0, y: 18 });
  ScrollTrigger.batch("section h2", {
    start: "top 85%",
    end: "bottom 60%",
    onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power2.out" }),
    onLeaveBack: (els) => gsap.to(els, { y: 12, opacity: 0.35, duration: 0.35, stagger: 0.05, ease: "power2.out" }),
  });

  const generic = ".toolset-card, .gallery-item, .pricing-card, .testimonial-card";
  gsap.set(generic, { opacity: 0.15, "--reveal-y": "22px" });
  ScrollTrigger.batch(generic, {
    start: "top 85%",
    end: "bottom 60%",
    onEnter: (els) => gsap.to(els, { duration: 0.45, opacity: 1, stagger: 0.06, ease: "power2.out", "--reveal-y": "0px" }),
    onLeaveBack: (els) => gsap.to(els, { duration: 0.35, opacity: 0.35, stagger: 0.05, ease: "power2.out", "--reveal-y": "16px" }),
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}

/* =====================================================
   BLOGS: Desktop timeline + left/right card reveals
   ===================================================== */
export function wireBlogsTimeline() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  if (window.matchMedia("(max-width: 1023px)").matches) return; // desktop only

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#blogs",
      start: "top 80%",
      end: "bottom 50%",
      scrub: true
    }
  });

  const cards = document.querySelectorAll("#blogs .blog-card");
  cards.forEach((card, i) => {
    timeline.fromTo(
      card,
      { x: i % 2 === 0 ? -40 : 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
      i * 0.15
    );
  });
}

export function wireBlogsTitleFade() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
  if (window.matchMedia("(max-width: 1023px)").matches) return;

  gsap.fromTo(
    "#blogs h2",
    { opacity: 0.2 },
    {
      opacity: 1,
      scrollTrigger: {
        trigger: "#blogs h2",
        start: "top 95%",
        end: "top 50%",
        scrub: true
      }
    }
  );
}
