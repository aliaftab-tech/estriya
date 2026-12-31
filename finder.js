import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export function finder(types, open, plan) {
  const $ = (s) => document.querySelector(s),
    panel = $("#finder"),
    tower = $(".tower"),
    model = $(".model");
  const motion = matchMedia("(prefers-reduced-motion:no-preference)");
  function button(parent, text, action) {
    const b = document.createElement("button");
    b.textContent = text;
    b.onclick = action;
    parent.append(b);
    return b;
  }
  // Level numbers follow the four visible bands of the concept elevation.
  const homes = [[0, 0], [1, 1], [1, 1], [2]].flatMap((row, f) =>
    row.map((type, j) => ({
      type,
      f,
      id: String((f + 1) * 100 + j + 1),
      aspect: row.length === 1 ? "Panoramic" : j ? "East" : "West",
    })),
  );
  let floor = 1,
    filter = -1,
    saved = [],
    compare = false;
  try {
    saved = homes
      .filter((h) =>
        JSON.parse(localStorage.getItem("estriya.saved") || "[]").includes(
          h.id,
        ),
      )
      .map((h) => h.id);
  } catch {}
  const floors = [0, 1, 2, 3].map((f) => {
    const b = button(tower, "", () => {
      floor = f;
      compare = false;
      render();
    });
    b.setAttribute("aria-label", "Level 0" + (f + 1));
    b.innerHTML = "<span>0" + (f + 1) + "</span>";
    b.style.setProperty("--top", [59.8, 45.3, 31.2, 13][f] + "%");
    b.style.setProperty("--h", [16.8, 14.5, 14.1, 18.2][f] + "%");
    b.style.setProperty("--crop", [71.875, 54.4, 37.5, 15.89][f] + "%");
    b.style.setProperty("--offset", 1.5 - f);
    return b;
  });
  const filters = ["All", "1 bed", "2 beds", "3 beds"].map((name, i) =>
    button($(".filters"), name, () => {
      filter = i - 1;
      floor = homes.find((h) => filter === -1 || h.type === filter).f;
      compare = false;
      render();
    }),
  );
  function render() {
    filters.forEach((b, i) =>
      b.setAttribute("aria-pressed", !compare && i === filter + 1),
    );
    floors.forEach((b, i) => {
      b.disabled =
        !compare &&
        filter !== -1 &&
        !homes.some((h) => h.type === filter && h.f === i);
      b.setAttribute(
        "aria-pressed",
        compare
          ? homes.some((h) => h.f === i && saved.includes(h.id))
          : floor === i,
      );
    });
    $(".floorLabel").textContent = compare
      ? "Saved residences"
      : "Level 0" +
        (floor + 1) +
        " / " +
        ["Garden", "Lower lake", "Upper lake", "Penthouse"][floor];
    const list = $(".units");
    list.replaceChildren();
    for (const home of homes.filter((h) =>
      compare ? saved.includes(h.id) : floor === h.f,
    )) {
      const { id, type, aspect } = home,
        [name, beds, area, terrace] = types[type],
        row = document.createElement("div");
      const view = button(row, "", () => plan(type, id));
      view.innerHTML =
        "<strong>" +
        id +
        " &nbsp; " +
        name +
        "</strong><small>" +
        aspect +
        " · " +
        beds +
        " bed · " +
        area +
        " m² + " +
        terrace +
        " m² terrace</small><small>View plan ↗</small>";
      const active = saved.includes(id);
      const save = button(row, active ? "♥" : "♡", () => {
        saved = active ? saved.filter((n) => n !== id) : [...saved, id];
        try {
          localStorage.setItem("estriya.saved", JSON.stringify(saved));
        } catch {}
        if (!saved.length) compare = false;
        render();
        (
          list.querySelector('[data-unit="' + id + '"]') || $(".saved button")
        ).focus({ preventScroll: true });
      });
      save.dataset.unit = id;
      save.setAttribute("aria-label", (active ? "Remove " : "Save ") + id);
      save.setAttribute("aria-pressed", active);
      list.append(row);
    }
    $(".saved").replaceChildren();
    button(
      $(".saved"),
      compare ? "← Back to levels" : "Compare saved (" + saved.length + ")",
      () => {
        compare = !compare;
        if (!compare) filter = -1;
        render();
      },
    ).disabled = !saved.length;
    if (motion.matches)
      gsap.from(list.children, {
        opacity: 0,
        y: 13,
        duration: 0.38,
        stagger: 0.06,
      });
  }
  function mode(on) {
    model.classList.toggle("layers", on);
    $(".turn").hidden = !on;
    $("#face").setAttribute("aria-pressed", !on);
    $("#cut").setAttribute("aria-pressed", on);
  }
  $("#face").onclick = () => mode(false);
  $("#cut").onclick = () => mode(true);
  let angle = -24;
  function rotate(delta) {
    angle = Math.min(52, Math.max(-52, angle + delta));
    tower.classList.toggle("positive", angle > 0);
    tower.style.setProperty("--turn", angle + "deg");
  }
  document
    .querySelectorAll(".turn button")
    .forEach((b, i) => (b.onclick = () => rotate(i ? 18 : -18)));
  let start,
    last,
    drag = false;
  model.onpointerdown = (e) => {
    drag = false;
    if (!model.classList.contains("layers") || e.target.closest(".mode,.turn"))
      return;
    start = last = e.clientX;
    model.onpointermove = (ev) => {
      if (Math.abs(ev.clientX - start) > 5) drag = true;
      if (drag) {
        rotate((ev.clientX - last) * 0.35);
        last = ev.clientX;
      }
    };
  };
  model.onpointerup =
    model.onpointercancel =
    model.onpointerleave =
      () => (model.onpointermove = null);
  model.addEventListener(
    "click",
    (e) => {
      if (drag && e.detail) {
        e.stopPropagation();
        drag = false;
      }
    },
    true,
  );
  mode(false);
  document.querySelectorAll(".find").forEach(
    (b) =>
      (b.onclick = () => {
        open(panel);
        render();
      }),
  );
  const word = $(".letters");
  word.replaceChildren(
    ...Array.from(word.textContent, (c) => {
      const el = document.createElement("span");
      el.textContent = c;
      el.setAttribute("aria-hidden", "true");
      return el;
    }),
  );
  gsap.matchMedia().add("(prefers-reduced-motion:no-preference)", () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#inside",
          start: "top bottom",
          end: "bottom bottom",
          scrub: 0.32,
        },
      })
      .from(
        ".interior",
        {
          yPercent: -5,
          scale: 1.14,
          duration: 1,
          ease: "power2.out",
        },
        0,
      )
      .from(
        ".letters span",
        { yPercent: 70, opacity: 0, stagger: 0.045, duration: 0.4 },
        0.22,
      )
      .to(
        ".letters span",
        { yPercent: -80, opacity: 0, stagger: 0.03, duration: 0.36 },
        1.12,
      )
      .from(
        ".dusk",
        { yPercent: 100, duration: 0.87, ease: "power2.inOut" },
        1.12,
      )
      .from(
        ".dusk img",
        { yPercent: -45, scale: 1.3, duration: 0.87, ease: "power2.inOut" },
        1.12,
      )
      .from(
        ".metrics>*",
        { opacity: 0, y: 38, stagger: 0.08, duration: 0.42 },
        1.86,
      )
      .to(".interior", { scale: 1.09, ease: "none", duration: 1.22 }, 1);
  });
}
