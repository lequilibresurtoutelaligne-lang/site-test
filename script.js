// Menu mobile — aucune dépendance externe
const bouton = document.querySelector('.menu-bouton');
const menu = document.getElementById('menu');

if (bouton && menu) {
  bouton.addEventListener('click', () => {
    const ouvert = menu.classList.toggle('est-ouvert');
    bouton.setAttribute('aria-expanded', String(ouvert));
  });

  // Referme le menu après un clic sur un lien
  menu.addEventListener('click', (e) => {
    if (e.target.matches('a')) {
      menu.classList.remove('est-ouvert');
      bouton.setAttribute('aria-expanded', 'false');
    }
  });
}
