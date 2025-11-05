const parks = [
  { name: "Acadia", lat: 44.35, lon: -68.21, top: "32%", left: "85%" },
  { name: "American Samoa", lat: -14.25, lon: -170.68, top: "90%", left: "10%" },
  { name: "Arches", lat: 38.68, lon: -109.57, top: "55%", left: "33%" },
  { name: "Badlands", lat: 43.75, lon: -102.5, top: "45%", left: "47%" },
  { name: "Big Bend", lat: 29.25, lon: -103.25, top: "75%", left: "38%" },
  { name: "Biscayne", lat: 25.65, lon: -80.08, top: "85%", left: "80%" },
  { name: "Black Canyon of the Gunnison", lat: 38.57, lon: -107.72, top: "55%", left: "35%" },
  { name: "Bryce Canyon", lat: 37.57, lon: -112.18, top: "57%", left: "30%" },
  { name: "Canyonlands", lat: 38.2, lon: -109.93, top: "55%", left: "32%" },
  { name: "Capitol Reef", lat: 38.2, lon: -111.17, top: "54%", left: "31%" },
  { name: "Carlsbad Caverns", lat: 32.17, lon: -104.44, top: "68%", left: "42%" },
  { name: "Channel Islands", lat: 34.01, lon: -119.42, top: "63%", left: "16%" },
  { name: "Congaree", lat: 33.78, lon: -80.78, top: "68%", left: "70%" },
  { name: "Crater Lake", lat: 42.94, lon: -122.1, top: "45%", left: "12%" },
  { name: "Cuyahoga Valley", lat: 41.24, lon: -81.55, top: "40%", left: "67%" },
  { name: "Death Valley", lat: 36.24, lon: -116.82, top: "60%", left: "22%" },
  { name: "Denali", lat: 63.33, lon: -150.5, top: "15%", left: "20%" },
  { name: "Dry Tortugas", lat: 24.63, lon: -82.87, top: "88%", left: "75%" },
  { name: "Everglades", lat: 25.32, lon: -80.93, top: "85%", left: "78%" },
  { name: "Gates of the Arctic", lat: 67.78, lon: -153.3, top: "10%", left: "18%" },
  { name: "Glacier", lat: 48.8, lon: -114.0, top: "30%", left: "25%" },
  { name: "Glacier Bay", lat: 58.5, lon: -137.0, top: "17%", left: "10%" },
  { name: "Grand Canyon", lat: 36.06, lon: -112.14, top: "60%", left: "27%" },
  { name: "Grand Teton", lat: 43.73, lon: -110.8, top: "48%", left: "31%" },
  { name: "Great Basin", lat: 38.98, lon: -114.3, top: "52%", left: "27%" },
  { name: "Great Sand Dunes", lat: 37.73, lon: -105.51, top: "58%", left: "36%" },
  { name: "Great Smoky Mountains", lat: 35.68, lon: -83.53, top: "63%", left: "67%" },
  { name: "Guadalupe Mountains", lat: 31.92, lon: -104.87, top: "70%", left: "41%" },
  { name: "Haleakalā", lat: 20.72, lon: -156.17, top: "88%", left: "5%" },
  { name: "Hawai‘i Volcanoes", lat: 19.38, lon: -155.2, top: "90%", left: "5%" },
  { name: "Hot Springs", lat: 34.51, lon: -93.05, top: "65%", left: "55%" },
  { name: "Indiana Dunes", lat: 41.65, lon: -87.0, top: "42%", left: "63%" },
  { name: "Isle Royale", lat: 48.1, lon: -88.55, top: "33%", left: "62%" },
  { name: "Joshua Tree", lat: 33.79, lon: -115.9, top: "67%", left: "22%" },
  { name: "Katmai", lat: 58.5, lon: -155.0, top: "17%", left: "13%" },
  { name: "Kenai Fjords", lat: 59.92, lon: -149.65, top: "16%", left: "16%" },
  { name: "Kings Canyon", lat: 36.8, lon: -118.55, top: "60%", left: "19%" },
  { name: "Kobuk Valley", lat: 67.55, lon: -159.28, top: "11%", left: "15%" },
  { name: "Lake Clark", lat: 60.97, lon: -153.42, top: "14%", left: "13%" },
  { name: "Lassen Volcanic", lat: 40.49, lon: -121.5, top: "43%", left: "13%" },
  { name: "Mammoth Cave", lat: 37.18, lon: -86.1, top: "58%", left: "64%" },
  { name: "Mesa Verde", lat: 37.18, lon: -108.49, top: "59%", left: "33%" },
  { name: "Mount Rainier", lat: 46.85, lon: -121.75, top: "36%", left: "13%" },
  { name: "New River Gorge", lat: 37.88, lon: -81.08, top: "58%", left: "69%" },
  { name: "North Cascades", lat: 48.7, lon: -121.2, top: "32%", left: "12%" },
  { name: "Olympic", lat: 47.97, lon: -123.5, top: "34%", left: "10%" },
  { name: "Petrified Forest", lat: 35.07, lon: -109.78, top: "63%", left: "29%" },
  { name: "Pinnacles", lat: 36.48, lon: -121.16, top: "61%", left: "17%" },
  { name: "Redwood", lat: 41.3, lon: -124.0, top: "40%", left: "10%" },
  { name: "Rocky Mountain", lat: 40.4, lon: -105.58, top: "49%", left: "38%" },
  { name: "Saguaro", lat: 32.25, lon: -110.5, top: "70%", left: "32%" },
  { name: "Sequoia", lat: 36.43, lon: -118.68, top: "59%", left: "19%" },
  { name: "Shenandoah", lat: 38.53, lon: -78.35, top: "56%", left: "72%" },
  { name: "Theodore Roosevelt", lat: 46.97, lon: -103.45, top: "42%", left: "45%" },
  { name: "Virgin Islands", lat: 18.33, lon: -64.73, top: "90%", left: "83%" },
  { name: "Voyageurs", lat: 48.5, lon: -92.88, top: "33%", left: "55%" },
  { name: "White Sands", lat: 32.78, lon: -106.17, top: "68%", left: "39%" },
  { name: "Wind Cave", lat: 43.57, lon: -103.48, top: "46%", left: "46%" },
  { name: "Wrangell–St. Elias", lat: 61.0, lon: -142.0, top: "14%", left: "9%" },
  { name: "Yellowstone", lat: 44.6, lon: -110.5, top: "46%", left: "30%" },
  { name: "Yosemite", lat: 37.83, lon: -119.5, top: "57%", left: "16%" },
  { name: "Zion", lat: 37.3, lon: -113.05, top: "58%", left: "29%" }
];
const map = L.map("map").setView([39.5, -98.35], 4);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap contributors",
}).addTo(map);

const infoBox = document.getElementById("info");
const parkName = document.getElementById("parkName");
const weatherDesc = document.getElementById("weatherDesc");
const weatherIcon = document.getElementById("weatherIcon");
const tempElement = document.getElementById("temp");
const unitToggle = document.getElementById("unitToggle");

let tempC = null;
let showingCelsius = true;

const cToF = c => (c * 9/5 + 32).toFixed(1);
function updateTempDisplay() {
  if (tempC === null) return;
  if (showingCelsius) {
    tempElement.textContent = `${tempC.toFixed(1)}°C`;
    unitToggle.textContent = "°F";
  } else {
    tempElement.textContent = `${cToF(tempC)}°F`;
    unitToggle.textContent = "°C";
  }
}

unitToggle.addEventListener("click", () => {
  showingCelsius = !showingCelsius;
  updateTempDisplay();
});
const dropdown = document.getElementById("parkSelect");

let selectedMarker = null;
let expanded = false;

 
function getWeatherEmoji(code) {
  if (code === undefined) return "❓";
  if ([0].includes(code)) return "☀️";
  if ([1, 2].includes(code)) return "🌤️";
  if ([3].includes(code)) return "☁️";
  if ([45, 48].includes(code)) return "🌫️";
  if ([51, 53, 55].includes(code)) return "🌦️";
  if ([61, 63, 65].includes(code)) return "🌧️";
  if ([66, 67].includes(code)) return "🌨️";
  if ([71, 73, 75, 77].includes(code)) return "❄️";
  if ([80, 81, 82].includes(code)) return "🌧️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "❓";
}


const fetchWeather = async (lat, lon) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
  );
  const data = await res.json();
  return data.current_weather;
};


const fetchForecast = async (lat, lon) => {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode,windspeed_10m_max&timezone=auto`
  );
  const data = await res.json();
  return data.daily;
};

(async function init() {
  for (let i = 0; i < parks.length; i++) {
    const park = parks[i];
    const weather = await fetchWeather(park.lat, park.lon);
    const emoji = weather ? getWeatherEmoji(weather.weathercode) : "⚠️";

    const icon = L.divIcon({
      className: "emoji-marker",
      html: `<div class="emoji">${emoji}</div>`,
      iconSize: [25, 25],
      iconAnchor: [12, 12],
    });

    const marker = L.marker([park.lat, park.lon], { icon }).addTo(map);

    marker.on("click", async () => {
      if (selectedMarker) selectedMarker.getElement().classList.remove("selected-marker");
      selectedMarker = marker;
      marker.getElement().classList.add("selected-marker");

      map.setView([park.lat, park.lon], 6);

      const weatherNow = await fetchWeather(park.lat, park.lon);
      parkName.textContent = park.name;

      if (weatherNow) {
        tempC = weatherNow.temperature; 
        updateTempDisplay();
        const condition = `Wind: ${weatherNow.windspeed} km/h`;
        weatherDesc.textContent = condition;
        weatherIcon.textContent = getWeatherEmoji(weatherNow.weathercode);
      } else {
        tempC = null;
        weatherDesc.textContent = "Weather unavailable";
        weatherIcon.textContent = "⚠️";
      }

      infoBox.classList.remove("hidden");

      let forecastBtn = document.getElementById("forecastBtn");
      if (!forecastBtn) {
        forecastBtn = document.createElement("button");
        forecastBtn.id = "forecastBtn";
        forecastBtn.textContent = "View 7-Day Forecast";
        infoBox.appendChild(forecastBtn);
      } else {
        forecastBtn.textContent = "View 7-Day Forecast";
      }

      forecastBtn.onclick = async () => {
        let forecastDiv = document.getElementById("forecast");

        if (!forecastDiv) {
          forecastDiv = document.createElement("div");
          forecastDiv.id = "forecast";
          infoBox.appendChild(forecastDiv);
        }

        infoBox.classList.toggle("expanded");
        const expandedNow = infoBox.classList.contains("expanded");

        forecastBtn.textContent = expandedNow ? "Hide Forecast" : "View 7-Day Forecast";

        if (expandedNow) {
          const daily = await fetchForecast(park.lat, park.lon);
          forecastDiv.innerHTML = daily.time
            .map((date, i) => {
              const emoji = getWeatherEmoji(daily.weathercode[i]);
              return `
                <div class="day">
                  <div>${new Date(date).toLocaleDateString("en-US", { weekday: "short" })}</div>
                  <div class="icon">${emoji}</div>
                  <div>${daily.temperature_2m_max[i]}° / ${daily.temperature_2m_min[i]}°C</div>
                  <div class="wind">${daily.windspeed_10m_max[i]} km/h</div>
                </div>
              `;
            })
            .join("");
        } else {
          forecastDiv.innerHTML = "";
        }
      };
    });

    const option = document.createElement("option");
    option.value = i;
    option.textContent = park.name;
    dropdown.appendChild(option);

    park.marker = marker;
  }
})();

dropdown.addEventListener("change", (e) => {
  const index = e.target.value;
  if (index === "") return;
  const park = parks[index];
  park.marker.fire("click");
});

map.on("click", (e) => {
  if (!e.originalEvent.target.closest(".leaflet-marker-icon")) {
    map.setView([39.5, -98.35], 4);
    infoBox.classList.add("hidden");
    dropdown.value = "";
    if (selectedMarker) selectedMarker.getElement().classList.remove("selected-marker");
  }
});
