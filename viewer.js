const viewer = document.querySelector('.image-viewer');
const viewerImage = viewer.querySelector('img');
const viewerTitle = viewer.querySelector('h2');
const originalLink = viewer.querySelector('.original-link');
let opener;

if (typeof viewer.showModal === 'function') {
  document.querySelectorAll('.screenshot').forEach((link) => {
    const image = link.querySelector('img');
    const figure = link.closest('figure');
    const caption = figure.querySelector('figcaption').textContent.trim();
    const subject = link.closest('article').querySelector('h3').textContent;
    link.setAttribute('aria-label', `Enlarge: ${subject} — ${caption}`);
    link.setAttribute('aria-haspopup', 'dialog');

    link.addEventListener('click', (event) => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      viewerTitle.textContent = `${subject} · ${caption}`;
      originalLink.href = link.href;
      viewerImage.alt = image.alt;
      viewerImage.src = link.href;
      viewer.showModal();
      viewer.querySelector('.viewer-body').scrollTop = 0;
    });
  });

  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => opener?.focus());
}

const sectionLinks = [...document.querySelectorAll('.section-nav a')];
function updateLocation() {
  const target = document.getElementById(location.hash.slice(1) || 'documents');
  const currentArea = target?.closest('.area');
  for (const link of sectionLinks) {
    if (link.hash === `#${currentArea?.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', updateLocation);
updateLocation();
