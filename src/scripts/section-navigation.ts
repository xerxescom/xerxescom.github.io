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

  const root = document.documentElement;
  const scrollKeys = new Set([
    "ArrowUp",
    "ArrowDown",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    " ",
  ]);
  let requested:
    { target: HTMLElement; item: (typeof items)[number] } | undefined;
  let lockTimer: number | undefined;
  let pending = false;

  function update() {
    pending = false;
    const height = window.innerHeight;
    const scrollY = window.scrollY;
    const maxScroll = Math.max(0, root.scrollHeight - height);
    const atBottom = scrollY >= maxScroll - 2;

    if (requested) {
      const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const targetY = scrollY + requested.target.getBoundingClientRect().top;
      // 靠近页底的锚点最多只能滚到页面末尾。
      const destination = Math.max(0, Math.min(maxScroll, targetY - padding));
      if (Math.abs(scrollY - destination) <= 2) {
        unlock();
      } else if (lockTimer === undefined) {
        requested = undefined;
      }
    }

    const active = requested?.item ?? activeFromScroll(height, atBottom);

    for (const item of items) {
      if (item === active) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    }
  }

  function activeFromScroll(height: number, atBottom: boolean) {
    const marker = Math.max(
      header.getBoundingClientRect().bottom + 48,
      height * 0.35,
    );
    if (atBottom && last.section.getBoundingClientRect().top < height - 48)
      return last;
    return items.find(
      ({ section }) => section.getBoundingClientRect().top <= marker,
    );
  }

  function queueUpdate() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  }

  function unlock() {
    window.clearTimeout(lockTimer);
    lockTimer = undefined;
  }

  function followScroll() {
    unlock();
    requested = undefined;
    queueUpdate();
  }

  function requestNavigation(hash: string, lockScroll: boolean) {
    unlock();
    const target = document.getElementById(hash.slice(1));
    const item =
      target && items.find(({ section }) => section.contains(target));
    requested = target && item ? { target, item } : undefined;
    if (requested && lockScroll)
      lockTimer = window.setTimeout(followScroll, 1500);
    queueUpdate();
  }

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (link) requestNavigation(link.hash, true);
  });
  window.addEventListener("hashchange", () => {
    // 历史记录可能恢复用户之前停留的位置，继续按实际视口高亮。
    if (requested?.target.id !== location.hash.slice(1)) {
      requestNavigation(location.hash, false);
    }
  });
  window.addEventListener("scroll", queueUpdate, { passive: true });
  window.addEventListener("resize", queueUpdate);
  window.addEventListener("wheel", followScroll, { passive: true });
  window.addEventListener("touchmove", followScroll, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (scrollKeys.has(event.key) && !event.defaultPrevented) followScroll();
  });
  requestNavigation(location.hash, true);
}
