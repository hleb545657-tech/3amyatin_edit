document.addEventListener("DOMContentLoaded", () => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 0.8 } });

    // Preparing the GSAP sequence with the new hero- classes
    tl.from(".hero-logo", { opacity: 0, y: -20 })
      .from(".hero-nav", { opacity: 0, y: -20 }, "-=0.6")
      .from(".hero-badge", { opacity: 0, y: 10 }, "-=0.6")
      .from(".hero-title", { opacity: 0, y: 30 }, "-=0.6")
      .from(".hero-subtitle", { opacity: 0, y: 20 }, "-=0.6")
      .from(".hero-description", { opacity: 0, y: 20 }, "-=0.6")
      .from(".hero-buttons", { opacity: 0, y: 20 }, "-=0.6")
      .from(".hero-number", { opacity: 0, scale: 0.8 }, "-=0.4");
});
