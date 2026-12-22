// Tasti "copia" per IBAN e causale. Facoltativo: senza script il sito funziona uguale.
(function () {
  if (!navigator.clipboard) return;
  var avviso = document.querySelector('.avviso');
  document.querySelectorAll('[data-copia]').forEach(function (tasto) {
    var campo = document.getElementById(tasto.dataset.copia);
    if (!campo) return;
    var iban = tasto.dataset.copia === 'iban';
    tasto.hidden = false;
    tasto.addEventListener('click', function () {
      var testo = campo.textContent.replace(/\s+/g, iban ? '' : ' ').trim();
      navigator.clipboard.writeText(testo).then(function () {
        tasto.textContent = iban ? 'copiato' : 'copiata';
        if (avviso) avviso.textContent = iban ? 'IBAN copiato.' : 'Causale copiata.';
        setTimeout(function () { tasto.textContent = 'copia'; if (avviso) avviso.textContent = ''; }, 2000);
      });
    });
  });
})();
