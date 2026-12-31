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
    gsap.from("h1,.title p", { opacity: 0, y: 18, duration: 1, stagger: 0.16 });
    gsap.to("header i", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });
    const portraits = gsap
      .timeline({
        repeat: -1,
        repeatDelay: 4,
        defaults: { duration: 1.4, ease: "power3.inOut" },
      })
      .to(".portrait img:nth-child(2)", { clipPath: "inset(0% 0% 0% 0%)" }, 4)
      .to(".portrait img:last-child", { clipPath: "inset(0% 0% 0% 0%)" }, 8)
      .set(".portrait img:nth-child(2)", { clipPath: "inset(100% 0% 0% 0%)" })
      .to(".portrait img:last-child", { clipPath: "inset(0% 0% 100% 0%)" }, 12)
      .set(".portrait img:last-child", { clipPath: "inset(100% 0% 0% 0%)" });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#opening",
          invalidateOnRefresh: true,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.33,
          onLeave: () => portraits.pause(),
          onEnterBack: () => portraits.resume(),
        },
      })
      .from(".signature", { opacity: 0, duration: 0.15 }, 0.04)
      .to(
        ".aperture",
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.74, ease: "power1.out" },
        0,
      )
      .to(".title", { xPercent: -32, duration: 0.8 }, 0)
      .to(".portrait", { yPercent: 22, scale: 1.28, duration: 0.75 }, 0)
      .to("h1", { yPercent: -140, duration: 0.48 }, 0)
      .fromTo(
        ".scene",
        { scale: 1.27, transformOrigin: "right center" },
        { scale: 1, duration: 1 },
        0,
      );
    gsap.fromTo(
      ".collection img",
      { scale: 1.22, yPercent: -8 },
      {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#residences",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    document.querySelectorAll("#residences h2,footer h2").forEach((el) => {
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
    "(min-height:541px) and (prefers-reduced-motion:no-preference)",
    mmScenes,
  );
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
        .from(".west", { yPercent: 40, duration: 1, ease: "none" }, 0)
        .from(".middle", { yPercent: 86, duration: 1, ease: "none" }, 0)
        .from(".east", { yPercent: 60, duration: 1, ease: "none" }, 0)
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

function mmScenes() {
  document.querySelectorAll(".spread").forEach((section) => {
    const figure = section.querySelector("figure");
    const copy = section.querySelector(".panorama>div");
    const word = section.querySelector(".waterword");
    gsap.set([...copy.children], { autoAlpha: 0 });
    const scene = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom bottom",
        scrub: 0.36,
        invalidateOnRefresh: true,
      },
    });
    // Hide the whole rail until its photograph has cleared the type.
    scene.set(copy, { visibility: "hidden" }, 0);
    if (word) {
      scene
        .fromTo(
          figure,
          { clipPath: "inset(28% 33% 28% 33%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.82 },
          0.49,
        )
        .fromTo(
          word,
          { opacity: 0, letterSpacing: ".22em" },
          { opacity: 1, letterSpacing: ".47em", duration: 0.46 },
          0.42,
        )
        .to(word, { autoAlpha: 0, yPercent: -40, duration: 0.35 }, 1.03);
    }
    const at = word ? 1.36 : 0.72;
    scene
      .fromTo(
        figure,
        { clipPath: "inset(0% 0% 0% 0%)" },
        {
          clipPath: () =>
            innerWidth <= 760
              ? "inset(0% 0% 0% 0%)"
              : word
                ? "inset(0% 0% 0% 32%)"
                : "inset(0% 32% 0% 0%)",
          duration: 0.63,
          immediateRender: !word,
        },
        at,
      )
      .fromTo(
        figure.firstElementChild,
        { scale: 1.28, yPercent: -9 },
        { scale: 1.08, yPercent: 3, ease: "none", duration: at + 1.23 },
        0,
      )
      .from(
        copy,
        { yPercent: () => (innerWidth <= 760 ? 105 : 30), duration: 0.57 },
        at + 0.06,
      )
      .set(
        copy,
        { visibility: "visible" },
        at + (innerWidth <= 760 ? 0.08 : 0.43),
      )
      .fromTo(
        [...copy.children],
        { y: 16, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.32, stagger: 0.035 },
        at + 0.38,
      );
  });
}
