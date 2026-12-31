import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function installMotion() {
  const media = gsap.matchMedia();
  media.add("(prefers-reduced-motion: no-preference)", () => {
    const scroll = new Lenis({
      lerp: 0.068,
      wheelMultiplier: 0.67,
      syncTouch: false,
      prevent: (node) => node.tagName === "DIALOG",
    });
    const tick = (time) => scroll.raf(time * 1000);
    gsap.ticker.add(tick);
    scroll.on("scroll", ScrollTrigger.update);
    // Let dialogs scroll independently, even if a wheel gesture was in flight.
    const observer = new MutationObserver(() => {
      if (document.querySelector("dialog[open]")) scroll.stop();
      else scroll.start();
    });
    document
      .querySelectorAll("dialog")
      .forEach((el) =>
        observer.observe(el, { attributes: true, attributeFilter: ["open"] }),
      );
    function jump(event) {
      const link = event.target.closest('a[href^="#"]');
      if (
        !link ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const dest = document.getElementById(link.hash.slice(1));
      if (!dest) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      scroll.start();
      const distance = Math.abs(dest.getBoundingClientRect().top);
      scroll.scrollTo(dest, {
        duration: Math.min(2.35, 1.1 + distance / 9000),
        easing: (t) => 0.5 - 0.5 * Math.cos(Math.PI * t),
      });
    }
    document.addEventListener("click", jump);
    return () => {
      document.removeEventListener("click", jump);
      observer.disconnect();
      gsap.ticker.remove(tick);
      scroll.destroy();
    };
  });
  media.add(
    "(prefers-reduced-motion:no-preference) and (min-height:541px)",
    () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: "#finishes",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.44,
          },
        })
        .from(
          ".hearth img",
          { yPercent: -22, scale: 1.24, duration: 1.32, ease: "power1.out" },
          0,
        )
        .from(
          ".materials > *",
          {
            y: 44,
            autoAlpha: 0,
            duration: 0.44,
            stagger: 0.09,
            ease: "power2.out",
          },
          0.64,
        );
      const film = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: "#finale",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.48,
        },
      });
      film
        .from(
          ".garage img",
          { scale: 1.31, yPercent: -10, duration: 100, ease: "none" },
          0,
        )
        .from(
          ".garage h2",
          { y: "26svh", opacity: 0, letterSpacing: ".12em", duration: 19 },
          15,
        )
        .from(".garage p", { y: 60, opacity: 0, duration: 13 }, 22)
        .fromTo(
          ".index-strip",
          { yPercent: 100 },
          { yPercent: -100, duration: 43, ease: "power1.inOut" },
          35,
        )
        .from(
          ".index-strip p",
          { y: 50, opacity: 0, duration: 10, stagger: 1.2 },
          43,
        )
        .to(".garage p", { opacity: 0, duration: 4 }, 52)
        .to(".garage img", { yPercent: -22, duration: 22 }, 78)
        .from(
          ".closing",
          { yPercent: 100, duration: 24, ease: "power2.out" },
          76,
        )
        .from(".closing strong", { y: 45, opacity: 0, duration: 14 }, 78)
        .from(
          ".closing a,.closing button,.closing small",
          { autoAlpha: 0, duration: 10, stagger: 0.8 },
          80,
        );
    },
  );
}
