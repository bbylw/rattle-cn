import { navItems } from "./data";
import { icons } from "./icons";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ----------------------------- Scroll UI ----------------------------- */

function initScrollWatchers(): void {
  const bar = document.getElementById("scroll-progress-bar");
  const header = document.getElementById("site-header");
  const backToTop = document.getElementById("back-to-top");

  const sections = navItems
    .map((item) => document.getElementById(item.id))
    .filter((el): el is HTMLElement => el !== null);

  const links = new Map<string, HTMLAnchorElement>();
  document.querySelectorAll<HTMLAnchorElement>(".nav-link[data-nav]").forEach((a) => {
    const key = a.dataset.nav;
    if (key) links.set(key, a);
  });

  const update = (): void => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const y = window.scrollY;

    if (bar) {
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    }
    header?.classList.toggle("is-scrolled", y > 8);

    const probe = y + window.innerHeight * 0.34;
    let current: string | null = null;
    for (const sec of sections) {
      const top = sec.getBoundingClientRect().top + y;
      if (top <= probe) current = sec.id;
    }
    if (max > 0 && y >= max - 2 && sections.length > 0) {
      current = sections[sections.length - 1].id;
    }
    links.forEach((a, id) => {
      const active = id === current;
      a.classList.toggle("is-active", active);
      if (active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });

    backToTop?.classList.toggle("is-visible", y > 720);
  };

  let ticking = false;
  const onScroll = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      update();
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

/* ---------------------------- Mobile nav ----------------------------- */

function initMobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggle || !nav) return;

  const setOpen = (open: boolean): void => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a")) setOpen(false);
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1060) setOpen(false);
  });
}

/* ------------------------- Reveal on scroll -------------------------- */

function initReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------- Stat counters --------------------------- */

function formatNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function initCounters(): void {
  const numbers = document.querySelectorAll<HTMLElement>(".stat-num[data-count]");
  if (numbers.length === 0) return;

  const run = (el: HTMLElement): void => {
    const target = Number(el.dataset.count ?? "0");
    const decimals = Number(el.dataset.decimals ?? "0");
    if (!Number.isFinite(target)) return;
    if (prefersReducedMotion) {
      el.textContent = formatNumber(target, decimals);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    const tick = (now: number): void => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatNumber(target * eased, decimals);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(target, decimals);
      }
    };
    requestAnimationFrame(tick);
  };

  if (!("IntersectionObserver" in window)) {
    numbers.forEach(run);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          run(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  numbers.forEach((el) => observer.observe(el));
}

/* ------------------------------- Tabs -------------------------------- */

function initTabs(): void {
  const tablist = document.querySelector<HTMLElement>(".tabs");
  if (!tablist) return;

  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (tabs.length === 0) return;

  const select = (tab: HTMLButtonElement, focus: boolean): void => {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") ?? "");
      if (panel) {
        panel.hidden = !selected;
        if (selected) {
          panel
            .querySelectorAll<HTMLElement>(".reveal")
            .forEach((el) => el.classList.add("is-visible"));
        }
      }
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(tab, false));
    tab.addEventListener("keydown", (event) => {
      let next: number | null = null;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        select(tabs[next], true);
      }
    });
  });
}

/* ----------------------------- Accordion ----------------------------- */

function initAccordion(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>(".q-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest<HTMLElement>(".q-item");
      if (!item) return;
      const wasOpen = btn.getAttribute("aria-expanded") === "true";
      item.parentElement?.querySelectorAll<HTMLElement>(".q-item.is-open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          other.querySelector<HTMLButtonElement>(".q-btn")?.setAttribute("aria-expanded", "false");
          other.querySelector<HTMLElement>(".q-panel")?.setAttribute("inert", "");
        }
      });
      item.classList.toggle("is-open", !wasOpen);
      btn.setAttribute("aria-expanded", String(!wasOpen));
      item.querySelector<HTMLElement>(".q-panel")?.toggleAttribute("inert", wasOpen);
    });
  });
}

/* ----------------------------- Copy code ----------------------------- */

function initCopy(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>("[data-copy-target]");
  buttons.forEach((btn) => {
    const label = btn.querySelector<HTMLElement>(".cw-copy-label");
    const iconEl = btn.querySelector<HTMLElement>(".cw-copy-icon");
    const original = label?.textContent ?? "复制";
    let timer: number | undefined;

    btn.addEventListener("click", async () => {
      const source = document.getElementById(btn.dataset.copyTarget ?? "");
      const text = source?.textContent ?? "";
      if (!text) return;

      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
      if (!ok) {
        try {
          const helper = document.createElement("textarea");
          helper.value = text;
          helper.style.position = "fixed";
          helper.style.opacity = "0";
          document.body.appendChild(helper);
          helper.select();
          ok = document.execCommand("copy");
          helper.remove();
        } catch {
          ok = false;
        }
      }

      if (!ok) return;
      btn.classList.add("is-copied");
      if (label) label.textContent = "已复制";
      if (iconEl) iconEl.innerHTML = icons.check;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = original;
        if (iconEl) iconEl.innerHTML = icons.copy;
      }, 2000);
    });
  });
}

/* ----------------------- Card pointer spotlight ---------------------- */

function initSpotlight(): void {
  if (window.matchMedia("(hover: none)").matches) return;
  document.querySelectorAll<HTMLElement>(".spot").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

export function initInteractions(): void {
  initScrollWatchers();
  initMobileNav();
  initReveal();
  initCounters();
  initTabs();
  initAccordion();
  initCopy();
  initSpotlight();
}
