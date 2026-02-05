
const searchInput = document.querySelector('#countrySearchInput');
const searchBtn = document.querySelector('#countrySearchButton');
const statusText = document.querySelector('#searchStatusMessage');
const olkeDiv = document.querySelector('#countryResultContainer');

async function searchCountry() {
  const query = searchInput.value;

  if (query.trim() === '') {
    statusText.innerText = 'Xahis edirik olke adini daxil edin!';
    return;
  }

  statusText.innerText = 'Loading...';
  olkeDiv.innerHTML = '';
  searchInput.value = '';

  const url = `https://restcountries.com/v3.1/name/${query}`;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      statusText.innerText = 'Olke tapilmadi!';
      return;
    }

    const data = await res.json();
    const country = data[0];

    statusText.innerText = '';

    const flag = country.flags?.png || '';
    const coat =
      country.coatOfArms && country.coatOfArms.png
        ? country.coatOfArms.png
        : '';
    const name = country.name?.common || 'Məlumat yoxdur';
    const timezones = country.timezones
      ? country.timezones.join(', ')
      : 'Məlumat yoxdur';

    const capital = country.capital ? country.capital[0] : 'paytaxt yoxdur';
    const region = country.region || 'Informasiya yoxdur';
    const population = country.population
      ? country.population.toLocaleString()
      : 'Informasiya yoxdur';
    const area = country.area
      ? country.area.toLocaleString()
      : 'Informasiya yoxdur';

    const callingCode =
      country.idd?.root && country.idd?.suffixes?.length
        ? country.idd.root + country.idd.suffixes[0]
        : 'Informasiya yoxdur';

    const lat = country.latlng ? country.latlng[0] : '-';
    const lng = country.latlng ? country.latlng[1] : '-';

    const currencies = country.currencies
      ? Object.values(country.currencies)[0].name
      : 'Informasiya yoxdur';

    olkeDiv.innerHTML = `
      <div class="countryInfoCard">
        <div class="cardMediaSection">
          <div class="imageGallery">
            ${flag ? `<img src="${flag}" alt="dovletBayragi" class="flag-only">` : ''}
            ${coat ? `<img src="${coat}" alt="dovletGerbi">` : ''}
          </div>
        </div>
        
        <div class="cardInfoSection">
          <h2>${name}</h2>
          <div class="countryDetailsInfo">
          <p><b>Paytaxti:</b> ${capital}</p>
          <p><b>Region:</b> ${region}</p>
          <p><b>Ehalisi:</b> ${population}</p>
          <p><b>Erazisi:</b> ${area} km²</p>
          <p><b>Telefon kodu:</b> ${callingCode}</p>
          <p><b>Pul vahidi:</b> ${currencies}</p>
          <p><b>Saat qursagi:</b> ${timezones}</p>
          <p><b>Koordinatlari:</b> ${lat} - ${lng}</p>
          </div>
        </div>
      </div>
    `;
  } catch (err) {
    statusText.innerText = 'Xeta bas verdi, yeniden cehd edin!';
  }
}


searchBtn.addEventListener('click', searchCountry);


searchInput.addEventListener('keyup', function (e) {
  if (e.key === 'Enter') {
    searchCountry();
  }
});