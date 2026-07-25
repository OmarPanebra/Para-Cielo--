const btnAbrir = document.getElementById('btnAbrir');
const btnCarta = document.getElementById('btnCarta');
const inicio = document.getElementById('inicio');
const carga = document.getElementById('carga');
const sorpresa = document.getElementById('sorpresa');
const carta = document.getElementById('carta');
const musica = document.getElementById('musica');

btnAbrir.addEventListener('click', () => {
  inicio.classList.remove('activa');
  carga.classList.add('activa');

  musica.play();

  setTimeout(() => {
    carga.classList.remove('activa');
    sorpresa.classList.add('activa');
    lanzarConfeti();
  }, 3000);
});

btnCarta.addEventListener('click', () => {
  carta.classList.remove('oculto');
});

carta.addEventListener('click', (e) => {
  if (e.target === carta) {
    carta.classList.add('oculto');
  }
});

function lanzarConfeti() {
  for (let i = 0; i < 80; i++) {
    const confeti = document.createElement('div');
    confeti.style.position = 'fixed';
    confeti.style.width = '8px';
    confeti.style.height = '8px';
    confeti.style.background = ['#b57edc','#d9b3ff','#c99be6','#ffffff'][Math.floor(Math.random()*4)];
    confeti.style.left = Math.random() * window.innerWidth + 'px';
    confeti.style.top = '-10px';
    confeti.style.borderRadius = '50%';
    confeti.style.zIndex = '5';
    document.body.appendChild(confeti);

    const duracion = Math.random() * 3 + 2;

    confeti.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: `translateY(${window.innerHeight + 50}px) rotate(720deg)`, opacity: 0 }
    ], {
      duration: duracion * 1000,
      easing: 'linear'
    });

    setTimeout(() => confeti.remove(), duracion * 1000);
  }
}