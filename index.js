const dbURL =
  "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags";
const countryList = document.querySelector(".countries-container");
const inputSearch = document.getElementById("inputSearch");
const inputRange = document.getElementById("inputRange");
const rangeValue = document.getElementById("rangeValue");
const minToMax = document.getElementById("minToMax");
const maxToMin = document.getElementById("maxToMin");
const alpha = document.getElementById("alpha");

let minToMaxValue = false;
let maxToMinValue = false;
let alphaValue = false;

let countries = [];

const populationRegex = (number) => {
  if (number === 0) {
    return "???";
  }
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

const fetchCountries = async () => {
  await fetch(dbURL)
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      countries = data;
    })
    .catch((err) => console.log(err));
};

const displayCountries = () => {
  countryList.innerHTML = countries
    .filter((country) => {
      if (!inputSearch.value) {
        return true;
      }
      return country.name.common
        .toLowerCase()
        .includes(inputSearch.value.toLowerCase());
    })
    .sort((a, b) => {
      if (minToMaxValue) {
        return a.population - b.population;
      } else if (maxToMinValue) {
        return b.population - a.population;
      }
      return;
    })
    .sort((a, b) => {
      if (alphaValue) {
        return a.name.common.localeCompare(b.name.common, "fr", {
          sensitivity: "base",
        });
      }
      return;
    })
    .map((country) => {
      return `
      <div class="country-box">
        <img src="${country.flags.svg}" alt="${country.flags.alt}"/>
        <h2>${country.name.common}</h2>
        <h3>${country.capital[0]}</h3>
        <p>Population : ${populationRegex(country.population)}</p>
      </div>
    `;
    })
    .slice(0, inputRange.value)
    .join("");
};

// Récupérer l'input et filtrer
inputSearch.addEventListener("input", () => {
  displayCountries();
});

// Gérer le nombre de pays affichés
inputRange.addEventListener("input", () => {
  rangeValue.textContent = inputRange.value;
  displayCountries();
});

/////////////////// Sort Part /////////////////////

const updateButtons = (oldValue, button, otherButtons) => {
  otherButtons[0].classList.remove("active");
  otherButtons[1].classList.remove("active");
  if (!oldValue) {
    button.classList.add("active");
  } else {
    button.classList.remove("active");
  }
};

minToMax.addEventListener("click", () => {
  updateButtons(minToMaxValue, minToMax, [maxToMin, alpha]);
  if (!minToMaxValue) {
    [minToMaxValue, maxToMinValue, alphaValue] = [true, false, false];
  } else {
    minToMaxValue = false;
  }
  displayCountries();
});

maxToMin.addEventListener("click", () => {
  updateButtons(maxToMinValue, maxToMin, [minToMax, alpha]);
  if (!maxToMinValue) {
    [minToMaxValue, maxToMinValue, alphaValue] = [false, true, false];
  } else {
    maxToMinValue = false;
  }
  displayCountries();
});

alpha.addEventListener("click", () => {
  updateButtons(alphaValue, alpha, [minToMax, maxToMin]);
  if (!alphaValue) {
    [minToMaxValue, maxToMinValue, alphaValue] = [false, false, true];
  } else {
    alphaValue = false;
  }
  displayCountries();
});

//////////////////////////////////////////////////////

const main = async () => {
  await fetchCountries();
  displayCountries();
};
main();
