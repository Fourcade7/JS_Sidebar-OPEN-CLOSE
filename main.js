const offcanvasEl = document.getElementById('offcanvasExample');

offcanvasEl.addEventListener('shown.bs.offcanvas', () => {
  document.body.classList.add('shifted');
});

offcanvasEl.addEventListener('hidden.bs.offcanvas', () => {
  document.body.classList.remove('shifted');
});
