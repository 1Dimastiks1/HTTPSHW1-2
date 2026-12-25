const renderCountriesList = (countries) => {
    const items = countries
        .map((country) => {
            return `<li>${country.name}</li>`;
        })
        .join("");

    return `<ul>${items}</ul>`;
};

const renderCountryCard = (country) => {
    const languages = country.languages
        .map((language) => {
            return `<li>${language.name}</li>`;
        })
        .join("");

    return `
    <div>
      <h2>${country.name}</h2>
      <p>Capital: ${country.capital || "-"}</p>
      <p>Population: ${country.population}</p>
      <ul>${languages}</ul>
      <img src="${country.flags.svg}" alt="${country.name}" width="320" />
    </div>
  `;
};

export { renderCountriesList, renderCountryCard };