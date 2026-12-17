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
