// Tasti "copia" per IBAN e causale. Facoltativo: senza script il sito funziona uguale.
(function () {
  if (!navigator.clipboard) return;
  var avviso = document.querySelector('.avviso');
  document.querySelectorAll('[data-copia]').forEach(function (tasto) {
    var campo = document.getElementById(tasto.dataset.copia);
    if (!campo || /in arrivo/i.test(campo.textContent)) return;
    tasto.hidden = false;
    tasto.setAttribute('aria-label', 'Copia ' + tasto.dataset.copia);
    tasto.addEventListener('click', function () {
      var testo = campo.textContent.replace(/\s+/g, tasto.dataset.copia === 'iban' ? '' : ' ').trim();
      navigator.clipboard.writeText(testo).then(function () {
        tasto.textContent = 'copiato';
        if (avviso) avviso.textContent = (tasto.dataset.copia === 'iban' ? 'IBAN' : 'Causale') + ' copiato.';
        setTimeout(function () { tasto.textContent = 'copia'; if (avviso) avviso.textContent = ''; }, 2000);
      });
    });
  });
})();
