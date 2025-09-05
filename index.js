document.addEventListener("DOMContentLoaded", () => {
  const btnCelsius = document.getElementById('btnC');
  const btnFahrenheit = document.getElementById('btnF');
  const searchForm = document.getElementById('searchForm');
  const input = document.getElementById('text');
  const cardInfo = document.getElementById('card-info');
  const loader = document.getElementById('loader');
  const inputError = document.getElementById('inputError');

  const activateCelsius = () => {
    btnCelsius?.classList.remove('btn-outline-primary');
    btnCelsius?.classList.add('btn-primary');

    btnFahrenheit?.classList.remove('btn-primary');
    btnFahrenheit?.classList.add('btn-outline-primary');
  }

  const activateFahrenheit = () => {
    btnCelsius?.classList.remove('btn-primary');
    btnCelsius?.classList.add('btn-outline-primary');

    btnFahrenheit?.classList.remove('btn-outline-primary');
    btnFahrenheit?.classList.add('btn-primary');
  }

  btnCelsius?.addEventListener('click', activateCelsius);
  btnFahrenheit?.addEventListener('click', activateFahrenheit);


  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const value = input?.value.trim();
    if (value?.length === 0) {
      inputError?.classList.remove('d-none');
      cardInfo?.classList.add('info-hidden')
      return;
    }

    inputError?.classList.add('d-none');

    if (value?.length > 0) {
      loader?.classList.remove('d-none');
      cardInfo?.classList.add('info-hidden');

      setTimeout(() => {
        loader?.classList.add('d-none');
        cardInfo?.classList.remove('info-hidden');
      }, 1000);
    }
  });

  input?.addEventListener('input', () => {
    if (inputError?.classList.contains('d-none') === false) {
      if (input.value.trim().length > 0) {
        inputError.classList.add('d-none');
      }
    }
  });
});
