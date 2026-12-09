// JavaScript del cliente: solo lo que no puede resolverse en el build.
// Todo es mejora progresiva: sin JS el contenido se ve completo.
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const lang = document.documentElement.lang;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)] as T[];

/* ---------- Tu hora local (cabecera y Contacto): la zona va en data-tz ---------- */
const clocks = $$<HTMLTimeElement>("[data-clock]");
const tick = () =>
  clocks.forEach((el) => {
    el.textContent = new Date().toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", timeZone: el.dataset.tz });
  });
tick();
setInterval(tick, 15000);

/* ---------- Idioma: recuerda la elección y conserva la sección en la que estabas ---------- */
$$<HTMLAnchorElement>(".lang-switch a").forEach((a) =>
  a.addEventListener("click", () => {
    try { localStorage.setItem("lang", a.dataset.lang ?? "es"); sessionStorage.setItem("skip-intro", "1"); } catch {}
    if (location.hash) a.href = a.pathname + location.hash;
  }),
);

/* ---------- Titular: entrada única, letra a letra, en la misma dirección que el blur ---------- */
const title = document.getElementById("title");
if (title) {
  const split = () => {
    let ci = 0;
    $$(".l1, .l2", title).forEach((line) => {
      line.setAttribute("aria-hidden", "true");   // el h1 conserva el texto completo en aria-label
      const words = (line.textContent ?? "").split(" ");
      line.textContent = "";
      words.forEach((w, k) => {
        const word = document.createElement("span");
        word.className = "w";
        [...w].forEach((c) => {
          const s = document.createElement("span");
          s.className = "ch"; s.textContent = c; s.style.setProperty("--c", String(ci++));
          word.append(s);
        });
        line.append(word);
        if (k < words.length - 1) line.append(" ");
      });
    });
  };
  // Al cambiar de idioma no se repite la entrada del titular
  let skip = false;
  try { skip = sessionStorage.getItem("skip-intro") === "1"; sessionStorage.setItem("skip-intro", ""); } catch {}
  if (reduce || skip) title.classList.add("run", "static");
  else document.fonts.ready.then(() => { split(); title.classList.add("run"); });
}

/* ---------- El blur se desplaza un poco con el scroll (la única respuesta al usuario) ---------- */
const rot = document.querySelector<HTMLElement>(".streaks .rot");
let rotTick = false;
if (rot && !reduce)
  addEventListener("scroll", () => {
    if (rotTick) return; rotTick = true;
    requestAnimationFrame(() => { rot.style.setProperty("--sx", Math.min(scrollY, innerHeight) * -0.12 + "px"); rotTick = false; });
  }, { passive: true });

/* ---------- Aparición de títulos y, escalonada, de los elementos de cada lista ---------- */
// Los que entran a la vez aparecen uno tras otro (70 ms); el retraso se borra después para no afectar a otras transiciones
const io = new IntersectionObserver((es) => {
  es.filter((e) => e.isIntersecting).forEach((e, k) => {
    const el = e.target as HTMLElement, delay = k * 70;
    el.style.transitionDelay = `${delay}ms`;
    el.classList.add("in");
    setTimeout(() => (el.style.transitionDelay = ""), 900 + delay);
    io.unobserve(el);
  });
}, { threshold: 0, rootMargin: "0px 0px -6% 0px" });
$$(".reveal").forEach((el) => io.observe(el));

/* ---------- Dock: marca la sección visible; se esconde al bajar y vuelve al subir ---------- */
const dock = document.querySelector<HTMLElement>(".dock");
if (dock) {
  const links = $$<HTMLAnchorElement>(".dock a[href^='#']");
  const spy = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + e.target.id;
      a.classList.toggle("on", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["top", "experiencia", "proyectos", "habilidades", "sobre", "contacto"].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  // En escritorio no aparece sobre el hero (ya está la cabecera); en móvil se ve al principio
  const wide = matchMedia("(min-width: 861px)"), hero = document.querySelector<HTMLElement>(".hero");
  let lastY = scrollY, raf = false;
  const place = () => {
    const y = scrollY, heroEnd = (hero?.offsetHeight ?? 0) * 0.8;
    const atEnd = y + innerHeight >= document.documentElement.scrollHeight - 40;
    const down = y > lastY + 4, up = y < lastY - 4;
    if (wide.matches && y < heroEnd) dock.classList.add("hide");
    else if (!wide.matches && y < 120) dock.classList.remove("hide");
    else if (atEnd || up) dock.classList.remove("hide");
    else if (down) dock.classList.add("hide");
    lastY = y; raf = false;
  };
  addEventListener("scroll", () => { if (!raf) { raf = true; requestAnimationFrame(place); } }, { passive: true });
  wide.addEventListener("change", place);
  place();
}

/* ---------- Proyectos: el escenario muestra el caso que está en el centro de la pantalla ---------- */
const work = document.getElementById("proyectos");
if (work) {
  const stage = work.querySelector<HTMLAnchorElement>(".stage");
  const tag = work.querySelector<HTMLElement>(".stage-tag");
  const arts = stage ? $$(".art", stage) : [];
  const cases = $$<HTMLLIElement>(".case", work);
  const rail = $$<HTMLAnchorElement>(".rail a", work);
  let active = 0, ticking = false;
  const activate = (i: number) => {
    if (i === active) return; active = i;
    arts.forEach((a, k) => { a.classList.toggle("on", k === i); a.classList.toggle("past", k < i); });
    cases.forEach((c, k) => c.classList.toggle("on", k === i));
    rail.forEach((a, k) => (k === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    if (tag) tag.textContent = cases[i].dataset.tag ?? "";
    if (stage) stage.href = cases[i].dataset.href ?? "#";
  };
  // El activo es el último caso cuyo inicio ya pasó el centro de la pantalla (funciona también con saltos);
  // el riel muestra cuánto has recorrido de cada caso
  const pick = () => {
    ticking = false;
    const mid = innerHeight / 2; let i = 0;
    cases.forEach((c, k) => { if (c.getBoundingClientRect().top <= mid) i = k; });
    activate(i);
    cases.forEach((c, k) => {
      const r = c.getBoundingClientRect();
      const p = k < i ? 1 : k > i ? 0 : Math.min(1, Math.max(0, (mid - r.top) / r.height));
      rail[k]?.style.setProperty("--p", p.toFixed(3));
    });
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(pick); } }, { passive: true });
  addEventListener("resize", pick);
  work.querySelector(".cases")?.addEventListener("focusin", (e) => {
    const c = (e.target as Element).closest<HTMLLIElement>(".case");
    if (c) activate(Number(c.dataset.i));
  });
  pick();
}

/* ---------- Copiar el correo (aviso visible y para lector de pantalla) ---------- */
const live = document.querySelector<HTMLElement>("[data-copy-live]");
$$<HTMLButtonElement>("[data-copy]").forEach((btn) => {
  const label = btn.querySelector<HTMLElement>(".copy-label");
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy ?? ""); }
    catch { if (live) live.textContent = btn.dataset.fail ?? ""; return; }
    if (label) label.textContent = btn.dataset.done ?? "";
    if (live) live.textContent = btn.dataset.live ?? "";
    setTimeout(() => { if (label) label.textContent = btn.dataset.label ?? ""; if (live) live.textContent = ""; }, 2000);
  });
});
