import debounce from "lodash.debounce";
import { error } from "@pnotify/core";
import "@pnotify/core/dist/PNotify.css";
import "@pnotify/core/dist/BrightTheme.css";
import "./style.css";

import fetchCountries from "./fetchCountries";
import { renderCountriesList, renderCountryCard } from "./renderCountry";

const inputEl = document.querySelector("#country-input");
const resultEl = document.querySelector("#result-container");

const handleInput = (event) => {
  const query = event.target.value.trim();

  if (!query) {
    resultEl.innerHTML = "";
    return;
  }

  fetchCountries(query)
    .then((countries) => {
      if (countries.length > 10) {
        resultEl.innerHTML = "";
        error({ text: "Too many matches found. Please enter a more specific query!" });
        return;
      }

      if (countries.length >= 2) {
        resultEl.innerHTML = renderCountriesList(countries);
        return;
      }

      if (countries.length === 1) {
        resultEl.innerHTML = renderCountryCard(countries[0]);
      }
    })
    .catch((err) => {
      resultEl.innerHTML = "";
      error({ text: err.message });
    });
};

inputEl.addEventListener("input", debounce(handleInput, 500));