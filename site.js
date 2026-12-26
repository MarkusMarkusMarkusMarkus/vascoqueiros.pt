const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch (e) {}
});

// página inicial: links antigos (/#/nome-do-texto)
if (document.body.classList.contains('inicio')) {
  const abrir = () => {
    const h = location.hash;
    if (!h.startsWith('#/')) return;
    const id = CSS.escape(h.slice(2));
    const a = document.querySelector(`.titulos a[href="/${id}/"], .titulos [data-id="${id}"] a`);
    if (a) location.replace(a.href);
  };
  addEventListener('hashchange', abrir);
  abrir();
}

// textos escritos em inglês: original <-> tradução
const ia = document.getElementById('ia');
if (ia) ia.addEventListener('click', () => {
  const en = document.body.classList.toggle('mostra-en');
  root.lang = en ? 'en' : 'pt';
  ia.textContent = en ? '✦ traduzir com AI para português' : '← voltar ao original';
});
