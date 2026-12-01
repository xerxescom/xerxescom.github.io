export function trackSectionNavigation(header: HTMLElement) {
  const items = Array.from(
    header.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'),
  )
    .flatMap((link) => {
      const section = document.getElementById(link.hash.slice(1));
      return section ? [{ link, section }] : [];
    })
    .reverse();
  const last = items[0];
  if (!last) return;

  const scrollKeys = new Set([
    "ArrowUp",
    "ArrowDown",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    " ",
  ]);
  let requestedHash = location.hash;
  let wasAtBottom = false;
  let pending = false;

  function update() {
    pending = false;
    const height = window.innerHeight;
    const marker = Math.max(
      header.getBoundingClientRect().bottom + 48,
      height * 0.35,
    );
    const atBottom =
      window.scrollY + height >= document.documentElement.scrollHeight - 2;
    if (wasAtBottom && !atBottom) requestedHash = "";
    wasAtBottom = atBottom;

    const visible = items.map((item) => ({
      item,
      bounds: item.section.getBoundingClientRect(),
    }));
    const requested = atBottom
      ? visible.find(
          ({ item, bounds }) =>
            item.link.hash === requestedHash &&
            bounds.top < height &&
            bounds.bottom > marker,
        )?.item
      : undefined;
    const active =
      requested ??
      (atBottom && visible[0].bounds.top < height - 48
        ? last
        : visible.find(({ bounds }) => bounds.top <= marker)?.item);

    for (const item of items) {
      if (item === active) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    }
  }

  function queueUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  function followScroll() {
    requestedHash = "";
    queueUpdate();
  }

  for (const { link } of items) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      requestedHash = link.hash;
      queueUpdate();
    });
  }
  window.addEventListener("hashchange", () => {
    requestedHash = location.hash;
    queueUpdate();
  });
  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  window.addEventListener("wheel", followScroll, { passive: true });
  window.addEventListener("touchmove", followScroll, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (scrollKeys.has(event.key) && !event.defaultPrevented) followScroll();
  });
  queueUpdate();
}
