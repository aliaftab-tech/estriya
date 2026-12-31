import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function initJourney() {
  const mm = gsap.matchMedia();
  const q = gsap.utils.selector("#journey");
  for (const label of q(".chapter")) {
    const word = label.textContent;
    label.setAttribute("aria-label", word);
    label.replaceChildren(
      ...Array.from(word, (c) => {
        const char = document.createElement("span");
        char.textContent = c;
        char.setAttribute("aria-hidden", "true");
        return char;
      }),
    );
  }
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".title > *", {
      y: 26,
      opacity: 0,
      duration: 1,
      stagger: 0.12,
      ease: "power3.out",
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".scene", { scale: 1.12, yPercent: 22, ease: "none", duration: 1 }, 0)
      .to(
        ".title",
        { yPercent: -28, opacity: 0, duration: 0.68, ease: "power1.in" },
        0,
      );
    document.querySelectorAll("figure").forEach((figure) => {
      gsap.fromTo(
        figure.querySelector("img"),
        { scale: 1.18, yPercent: -7 },
        {
          yPercent: 7,
          ease: "none",
          scrollTrigger: {
            trigger: figure,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(figure, {
        clipPath: "inset(12% 8% 12% 8%)",
        ease: "power2.out",
        scrollTrigger: {
          trigger: figure,
          start: "top 95%",
          end: "center 55%",
          scrub: 0.4,
        },
      });
    });
    document
      .querySelectorAll(".spread h2,#residences h2,footer h2")
      .forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 48,
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.15,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 96%", fastScrollEnd: true },
        });
      });
    gsap.from("footer", {
      clipPath: "inset(0% 7% 0% 7%)",
      scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
        end: "bottom bottom",
        scrub: 0.32,
      },
    });
  });
  mm.add(
    "(prefers-reduced-motion: no-preference) and (min-height:441px)",
    () => {
      const entry = gsap.timeline({
        scrollTrigger: {
          trigger: "#journey",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      });
      entry
        .from(".west", { yPercent: 58, duration: 1, ease: "none" }, 0)
        .from(".east", { yPercent: 108, duration: 1, ease: "none" }, 0)
        .from(".verse", { yPercent: 50, opacity: 0, duration: 0.65 }, 0.22);

      // The photo stays full-size under a moving window. The three masks share
      // a single background position so they resolve into one continuous facade.
      const cut = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "#journey",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.38,
        },
      });
      cut
        .to(".poem", { yPercent: -63, duration: 34, ease: "power1.in" }, 0)
        .fromTo(
          ".vista",
          { clipPath: "inset(77% 39% 0% 39%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 36 },
          1,
        )
        .fromTo(
          ".vista img",
          { scale: 1.32, yPercent: 13 },
          { scale: 1, yPercent: 0, ease: "power1.out", duration: 57 },
          0,
        )
        .fromTo(
          ".lake span",
          { yPercent: 85, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 1.25, duration: 11 },
          24,
        )
        .to(
          ".lake span",
          { yPercent: -70, opacity: 0, stagger: 0.65, duration: 9 },
          49,
        )
        .to(".navigation", { color: "#fff", duration: 5 }, 17);
      const bounds = [
        [0, 67],
        [32.94, 32.94],
        [67, 0],
      ];
      bounds.forEach(([left, right], i) => {
        const mask = (top) =>
          "inset(" + top + "% " + right + "% 0% " + left + "%)";
        cut.fromTo(
          q(".panels div")[i],
          { clipPath: mask(100) },
          { clipPath: mask(0), duration: 28 },
          [58, 52, 63][i],
        );
      });
      cut
        .from(".panels", { scale: 1.14, duration: 48, ease: "power1.out" }, 52)
        .fromTo(
          ".arrival span",
          { opacity: 0, yPercent: 90 },
          { opacity: 1, yPercent: 0, stagger: 1.3, duration: 12 },
          74,
        )
        .from(".rail", { scaleX: 0.05, duration: 100, ease: "none" }, 0);
    },
  );
}
