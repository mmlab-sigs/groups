function setupShelf() {
  const shelf = document.getElementById("work")!;
  const strip = shelf.querySelector<HTMLElement>("#paper-strip")!;
  const cards = Array.from(strip.querySelectorAll("a"));
  if (cards.length < 2) return;

  const controls = shelf.querySelector<HTMLElement>(".shelf-controls")!;
  const toggle = controls.querySelector<HTMLButtonElement>("[data-toggle]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches;
  let visible = false;
  let hovering = false;
  let touching = false;
  let direction = 1;
  let frame = 0;
  let last = 0;
  let remaining = 0;
  let resumeAt = 0;

  // Move the native scroll area, reversing at the ends. Each paper has one
  // focusable link, and swiping or tabbing works even without the player.
  function tick(now: number) {
    const elapsed = Math.min(now - last, 50);
    last = now;
    if (now >= resumeAt) {
      const end = strip.scrollWidth - strip.clientWidth;
      if (strip.scrollLeft >= end - 1) direction = -1;
      if (strip.scrollLeft <= 1) direction = 1;
      // scrollLeft can round to whole pixels even on high refresh displays.
      remaining += elapsed * 0.024;
      const pixels = Math.floor(remaining);
      if (pixels) strip.scrollLeft += direction * pixels;
      remaining -= pixels;
    }
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    toggle.toggleAttribute("data-paused", paused);
    toggle.setAttribute(
      "aria-label",
      document.documentElement.lang === "zh-CN"
        ? paused
          ? "开始自动滚动"
          : "暂停自动滚动"
        : paused
          ? "Start automatic scrolling"
          : "Pause automatic scrolling",
    );
    if (
      paused ||
      hovering ||
      touching ||
      !visible ||
      strip.matches(":focus-within")
    )
      return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  document.addEventListener("site-language", sync);
  toggle.addEventListener("click", () => {
    paused = !paused;
    resumeAt = 0;
    sync();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  for (const button of controls.querySelectorAll<HTMLButtonElement>(
    "[data-step]",
  )) {
    button.addEventListener("click", () => {
      direction = Number(button.dataset.step);
      const end = strip.scrollWidth - strip.clientWidth;
      const step = cards[1].offsetLeft - cards[0].offsetLeft;
      const wrap =
        direction > 0 ? strip.scrollLeft >= end - 1 : strip.scrollLeft <= 1;
      const left = wrap
        ? direction > 0
          ? 0
          : end
        : strip.scrollLeft + direction * step;
      resumeAt = performance.now() + 3500;
      strip.scrollTo({
        left,
        behavior: reduced.matches || wrap ? "instant" : "smooth",
      });
    });
  }
  strip.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const index = cards.indexOf(event.target as HTMLAnchorElement);
    const delta = event.key === "ArrowRight" ? 1 : -1;
    cards[(index + delta + cards.length) % cards.length].focus();
  });
  strip.addEventListener("pointerenter", (event) => {
    hovering = event.pointerType !== "touch";
    sync();
  });
  strip.addEventListener("pointerleave", () => {
    hovering = false;
    sync();
  });
  strip.addEventListener(
    "touchstart",
    () => {
      touching = true;
      sync();
    },
    { passive: true },
  );
  function stopTouch() {
    touching = false;
    resumeAt = performance.now() + 3500;
    sync();
  }
  strip.addEventListener("touchend", stopTouch);
  strip.addEventListener("touchcancel", stopTouch);
  strip.addEventListener("focusin", sync);
  strip.addEventListener("focusout", () => queueMicrotask(sync));
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(strip);
  controls.hidden = false;
  strip.classList.add("enhanced");
  sync();
}

setupShelf();
