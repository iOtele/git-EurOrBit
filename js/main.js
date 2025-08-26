// City data as JS array
const cities = [
  {
    latitude: "52.367",
    longitude: "4.904",
    city: "Amsterdam",
    country: "Netherlands",
  },
  {
    latitude: "39.933",
    longitude: "32.859",
    city: "Ankara",
    country: "Turkey",
  },
  {
    latitude: "56.134",
    longitude: "12.945",
    city: "Åstorp",
    country: "Sweden",
  },
  {
    latitude: "37.983",
    longitude: "23.727",
    city: "Athens",
    country: "Greece",
  },
  {
    latitude: "54.597",
    longitude: "-5.930",
    city: "Belfast",
    country: "Northern Ireland",
  },
  {
    latitude: "41.387",
    longitude: "2.168",
    city: "Barcelona",
    country: "Spain",
  },
  {
    latitude: "52.520",
    longitude: "13.405",
    city: "Berlin",
    country: "Germany",
  },
  {
    latitude: "46.948",
    longitude: "7.447",
    city: "Bern",
    country: "Switzerland",
  },
  { latitude: "43.263", longitude: "-2.935", city: "Bilbao", country: "Spain" },
  {
    latitude: "50.847",
    longitude: "4.357",
    city: "Brussels",
    country: "Belgium",
  },
  {
    latitude: "47.497",
    longitude: "19.040",
    city: "Bucharest",
    country: "Romania",
  },
  {
    latitude: "59.329",
    longitude: "18.068",
    city: "Budapest",
    country: "Hungary",
  },
  {
    latitude: "51.483",
    longitude: "-3.168",
    city: "Cardiff",
    country: "Wales",
  },
  {
    latitude: "50.937",
    longitude: "6.96",
    city: "Cologne",
    country: "Germany",
  },
  {
    latitude: "55.676",
    longitude: "12.568",
    city: "Copenhagen",
    country: "Denmark",
  },
  { latitude: "51.898", longitude: "-8.475", city: "Cork", country: "Ireland" },
  {
    latitude: "53.349",
    longitude: "-6.260",
    city: "Dublin",
    country: "Ireland",
  },
  {
    latitude: "55.953",
    longitude: "-3.188",
    city: "Edinburgh",
    country: "Scotland",
  },
  {
    latitude: "43.7696",
    longitude: "11.255",
    city: "Florence",
    country: "Italy",
  },
  {
    latitude: "50.110",
    longitude: "8.682",
    city: "Frankfurt",
    country: "Germany",
  },
  {
    latitude: "43.254",
    longitude: "6.637",
    city: "French Riviera",
    country: "France",
  },
  {
    latitude: "32.650",
    longitude: "-16.908",
    city: "Funchal",
    country: "Portugual",
  },
  { latitude: "36.140", longitude: "-5.353", city: "Gibraltar", country: "" },
  {
    latitude: "57.708",
    longitude: "11.974",
    city: "Gothenburg",
    country: "Sweden",
  },
  {
    latitude: "53.548",
    longitude: "9.987",
    city: "Hamburg",
    country: "Germany",
  },
  {
    latitude: "60.169",
    longitude: "24.938",
    city: "Helsinki",
    country: "Finland",
  },
  { latitude: "39.020", longitude: "1.482", city: "Ibiza", country: "Spain" },
  { latitude: "50.450", longitude: "30.523", city: "Kyiv", country: "Ukraine" },
  {
    latitude: "61.115",
    longitude: "10.466",
    city: "Lillehammer",
    country: "Norway",
  },
  {
    latitude: "38.722",
    longitude: "-9.139",
    city: "Lisbon",
    country: "Portugual",
  },
  {
    latitude: "51.507",
    longitude: "-0.127",
    city: "London",
    country: "England",
  },
  { latitude: "40.416", longitude: "-3.703", city: "Madrid", country: "Spain" },
  {
    latitude: "39.695",
    longitude: "3.017",
    city: "Mallorca",
    country: "Spain",
  },
  {
    latitude: "53.480",
    longitude: "-2.242",
    city: "Manchester",
    country: "England",
  },
  {
    latitude: "43.296",
    longitude: "5.369",
    city: "Marseille",
    country: "France",
  },
  {
    latitude: "27.760",
    longitude: "-15.586",
    city: "Maspalomas",
    country: "Spain",
  },
  { latitude: "45.464", longitude: "9.190", city: "Milan", country: "Italy" },
  {
    latitude: "48.135",
    longitude: "11.582",
    city: "Munich",
    country: "Germany",
  },
  { latitude: "40.851", longitude: "14.268", city: "Naples", country: "Italy" },
  { latitude: "43.034", longitude: "-2.417", city: "Oñati", country: "Spain" },
  { latitude: "59.913", longitude: "10.752", city: "Oslo", country: "Norway" },
  { latitude: "48.856", longitude: "2.352", city: "Paris", country: "France" },
  {
    latitude: "50.075",
    longitude: "14.437",
    city: "Prague",
    country: "Czech Republic",
  },
  {
    latitude: "64.146",
    longitude: "-21.942",
    city: "Reykjavík",
    country: "Iceland",
  },
  { latitude: "56.879", longitude: "24.603", city: "Riga", country: "Latvia" },
  { latitude: "41.902", longitude: "12.496", city: "Rome", country: "Italy" },
  {
    latitude: "39.453",
    longitude: "-31.127",
    city: "Santa Cruz das Flores",
    country: "Portugual",
  },
  {
    latitude: "28.463",
    longitude: "-16.251",
    city: "Santa Cruz de Tenerife",
    country: "Spain",
  },
  {
    latitude: "57.273",
    longitude: "-6.215",
    city: "Skye",
    country: "Scotland",
  },
  {
    latitude: "42.697",
    longitude: "23.321",
    city: "Sofia",
    country: "Bulgaria",
  },
  {
    latitude: "59.329",
    longitude: "18.068",
    city: "Stockholm",
    country: "Sweden",
  },
  {
    latitude: "59.437",
    longitude: "24.753",
    city: "Tallinn",
    country: "Estonia",
  },
  {
    latitude: "18.208",
    longitude: "16.373",
    city: "Vienna",
    country: "Austria",
  },
  {
    latitude: "52.229",
    longitude: "21.012",
    city: "Warsaw",
    country: "Poland",
  },
  { latitude: "53.961", longitude: "-1.07", city: "York", country: "England" },
  {
    latitude: "47.376",
    longitude: "8.541",
    city: "Zurich",
    country: "Switzerland",
  },
];

document.addEventListener("DOMContentLoaded", function () {
  const citySelect = document.getElementById("citySelect");
  const resultDiv = document.getElementById("apiResult");

  // Populate dropdown from JS array
  citySelect.innerHTML =
    '<option disabled selected value="">-- select a city --</option>';
  cities.forEach((city) => {
    const option = document.createElement("option");
    option.value = JSON.stringify({ lat: city.latitude, lon: city.longitude });
    option.textContent = `${city.city}, ${city.country}`;
    citySelect.appendChild(option);
  });

  citySelect.addEventListener("change", function () {
    const selected = citySelect.value;
    if (!selected) {
      resultDiv.textContent = "Please select a city.";
      return;
    }
    resultDiv.innerHTML =
      '<span class="loading-message">Getting weather data...</span>';
    const coords = JSON.parse(selected);
    const url = `http://www.7timer.info/bin/api.pl?lon=${coords.lon}&lat=${coords.lat}&product=civillight&output=json`;
    fetch(url)
      .then((response) => response.text())
      .then((text) => {
        let data;
        try {
          data = JSON.parse(text);
        } catch (e) {
          const fixed = text.replace(/"min"\s*:\s*},/g, '"min": null},');
          try {
            data = JSON.parse(fixed);
          } catch (e2) {
            resultDiv.textContent =
              "Error fetching data: Invalid API response.";
            return;
          }
        }
        if (
          !data.dataseries ||
          !Array.isArray(data.dataseries) ||
          data.dataseries.length === 0
        ) {
          resultDiv.textContent = "No weather data available.";
          return;
        }

        const cards = data.dataseries
          .map((entry) => {
            const dateStr = entry.date ? String(entry.date) : "N/A";
            const formattedDate =
              dateStr.length === 8
                ? `${dateStr.slice(0, 4)}-${dateStr.slice(
                    4,
                    6
                  )}-${dateStr.slice(6, 8)}`
                : dateStr;
            const weatherType = entry.weather || "N/A";

            const weatherIcons = {
              clear: "clear.png",
              cloudy: "cloudy.png",
              lightrain: "lightrain.png",
              rain: "rain.png",
              pcloudy: "pcloudy.png",
              mcloudy: "mcloudy.png",
              oshower: "oshower.png",
              ishower: "ishower.png",
              snow: "snow.png",
              rainsnow: "rainsnow.png",
              lightsnow: "lightsnow.png",
              fog: "fog.png",
              humid: "humid.png",
              tsrain: "tsrain.png",
              tstorm: "tstorm.png",
              windy: "windy.png",
              cloudline: "cloudline.png",
            };
            const iconFile = weatherIcons[weatherType] || "cloudy.png";
            const iconHtml = `<img src="images/${iconFile}" alt="${weatherType}" class="weather-icon" style="height:40px;vertical-align:middle;margin-right:8px;">`;
            const tempMax =
              entry.temp2m && entry.temp2m.max !== undefined
                ? entry.temp2m.max + "°C"
                : "N/A";
            const tempMin =
              entry.temp2m && entry.temp2m.min !== undefined
                ? entry.temp2m.min + "°C"
                : "N/A";
            const wind10m_max =
              entry.wind10m_max !== undefined
                ? entry.wind10m_max + " m/s"
                : "N/A";
            return `
         
            <div class="weather-card">
              <div class="weather-date">${formattedDate}</div>
              <div class="weather-type">${iconHtml}Weather: ${weatherType}</div>
              <div class="weather-temp">Temp: <br/>Max ${tempMax} |<br/> Min ${tempMin}</div>
              <div class="weather-wind">Wind: Max  ${wind10m_max}</div>
            </div>
   
          `;
          })
          .join("");
        resultDiv.innerHTML = cards;
      })
      .catch((error) => {
        resultDiv.textContent = "Error fetching data: " + error;
      });
  });
});
