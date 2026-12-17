const reviews = document.querySelector('.reviews');
if (reviews && matchMedia('(min-width: 950px)').matches) {
  reviews.scrollLeft = (reviews.scrollWidth - reviews.clientWidth) / 2;
}
function showService() {
  const detail = document.getElementById(location.hash.slice(1));
  if (detail instanceof HTMLDetailsElement) detail.open = true;
}
showService();
addEventListener('hashchange', showService);

const links = [...document.querySelectorAll('.orbit a')];
if (links.length) {
  function selectReview() {
    const selected = links.find(link => link.hash === location.hash) || links[0];
    for (const link of links) {
      document.getElementById(link.hash.slice(1)).hidden = link !== selected;
      if (link === selected) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }
  addEventListener('hashchange', selectReview);
  selectReview();
}
for (const button of document.querySelectorAll('[data-video]')) {
  button.onclick = () => {
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + button.dataset.video + '?autoplay=1';
    player.title = button.getAttribute('aria-label');
    player.allow = 'autoplay; fullscreen; picture-in-picture';
    button.replaceWith(player);
    player.focus();
  };
}

// Auto slider: advance one card every 3.5 s, rewind at the end, pause while the visitor hovers, touches or tabs into it.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const slider of document.querySelectorAll('.strip, .reviews')) {
    let hold = false;
    // Endless loop: append inert copies of the cards so the row never ends in empty space.
    const originals = [...slider.children];
    for (const card of originals) { const copy = card.cloneNode(true); copy.setAttribute('aria-hidden', 'true'); copy.tabIndex = -1; copy.querySelectorAll('a').forEach(a => a.tabIndex = -1); slider.append(copy); }
    slider.loop = originals.length ? slider.children[originals.length].offsetLeft - originals[0].offsetLeft : 0;
    for (const e of ['pointerenter', 'focusin', 'touchstart']) slider.addEventListener(e, () => hold = true, { passive: true });
    for (const e of ['pointerleave', 'focusout', 'touchend']) slider.addEventListener(e, () => hold = false, { passive: true });
    setInterval(() => {
      if (hold || document.hidden) return;
      const step = slider.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(slider).columnGap);
      if (slider.loop && slider.scrollLeft >= slider.loop) slider.scrollTo({ left: slider.scrollLeft - slider.loop, behavior: 'instant' });
      const atEnd = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
      slider.scrollTo({ left: atEnd ? 0 : slider.scrollLeft + step, behavior: 'smooth' });
    }, 3500);
  }
}
