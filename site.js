const root = document.documentElement;
document.getElementById('theme').addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  if (dark) root.dataset.theme = 'dark'; else delete root.dataset.theme;
  try { localStorage.theme = dark ? 'dark' : 'light'; } catch (e) {}
});

// página inicial: separadores, e links antigos (/#/nome-do-texto)
if (document.body.classList.contains('inicio')) {
  const abrir = () => {
    const h = location.hash;
    if (h.startsWith('#/')) {
      const id = CSS.escape(h.slice(2));
      const a = document.querySelector(`.titulos a[href="/${id}/"], .titulos [data-id="${id}"] a`);
      if (a) location.replace(a.href);
    } else if (h === '#politica' || h === '#opiniao') {
      document.body.dataset.sec = h.slice(1);
    }
  };
  document.querySelectorAll('.tabs a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(null, '', a.hash);
    abrir();
  }));
  addEventListener('hashchange', abrir);
  abrir();
}

// textos: página tipo Google Docs
const doc = document.getElementById('documento');
if (doc) {
  const ALTURA = 1123 - 96;  // fundo da área de texto numa folha A4
  const primeira = doc.querySelector('.folha');
  const original = primeira.innerHTML;
  const largo = matchMedia('(min-width:861px)');
  const zoom = document.getElementById('zoom');
  const ia = document.getElementById('ia');

  // régua em centímetros, com o zero na margem
  const regua = document.createElement('div');
  regua.className = 'regua';
  regua.setAttribute('aria-hidden', 'true');
  for (let cm = -2; cm <= 18; cm++) {
    if (!cm) continue;
    const n = document.createElement('span');
    n.textContent = Math.abs(cm);
    n.style.left = 96 + cm * 37.8 + 'px';
    regua.append(n);
  }
  doc.prepend(regua);

  // reparte o texto visível por folhas
  const paginar = () => {
    doc.style.zoom = 1;
    doc.querySelectorAll('.folha ~ .folha').forEach(f => f.remove());
    primeira.innerHTML = original;
    if (largo.matches) {
      let folha = primeira;
      let corpo = [...folha.querySelectorAll('.corpo')].find(c => c.offsetHeight);
      const blocos = [...corpo.children];
      const fundo = b => b.getBoundingClientRect().bottom - folha.getBoundingClientRect().top;
      blocos.forEach(b => {
        if (corpo !== b.parentNode) corpo.append(b);
        if (fundo(b) <= ALTURA || b === corpo.firstElementChild) return;
        folha = document.createElement('article');
        folha.className = 'folha';
        corpo = corpo.cloneNode(false);
        folha.append(corpo);
        doc.append(folha);
        corpo.append(b);
      });
      doc.style.zoom = zoom.value;
    }
  };
  zoom.addEventListener('change', () => { doc.style.zoom = zoom.value; });
  document.getElementById('imprimir').addEventListener('click', () => print());
  largo.addEventListener('change', paginar);

  // textos escritos em inglês: original <-> tradução
  if (ia) ia.addEventListener('click', () => {
    const en = document.body.classList.toggle('mostra-en');
    root.lang = en ? 'en' : 'pt';
    ia.textContent = en ? '✦ traduzir com AI para português' : '← voltar ao original';
    paginar();
  });

  paginar();
  document.fonts.ready.then(paginar);
}
