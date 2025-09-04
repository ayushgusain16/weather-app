document.addEventListener("DOMContentLoaded", () => {
  const btnCelsius = document.getElementById('btnC');
  const btnFahrenheit = document.getElementById('btnF');

  if (!btnCelsius || !btnFahrenheit) {
    return;
  }

  const activateCelsius = () => {
    btnCelsius.classList.remove('btn-outline-primary');
    btnCelsius.classList.add('btn-primary');

    btnFahrenheit.classList.remove('btn-primary');
    btnFahrenheit.classList.add('btn-outline-primary');
  }

  const activateFahrenheit = () => {
    btnCelsius.classList.remove('btn-primary');
    btnCelsius.classList.add('btn-outline-primary');

    btnFahrenheit.classList.remove('btn-outline-primary');
    btnFahrenheit.classList.add('btn-primary');
  }

  btnCelsius.addEventListener('click', activateCelsius);
  btnFahrenheit.addEventListener('click', activateFahrenheit);
});
