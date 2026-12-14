import { searchMovies } from "./api.js";

const input = document.getElementById("search-input");
const results = document.getElementById("results");
const message = document.getElementById("message");
const loadMoreBtn = document.getElementById("load-more");

let currentQuery = "";
let page = 1;
let shownCount = 0;
let timer;
let requestId = 0;

function createCard(movie) {
  const poster = movie.Poster !== "N/A"
    ? `<img src="${movie.Poster}" alt="Poster de ${movie.Title}">`
    : `<div class="no-poster">Pas de poster</div>`;

  const card = document.createElement("article");
  card.className = "movie-card";
  card.innerHTML = `
    ${poster}
    <h3>${movie.Title} <span class="year">${movie.Year}</span></h3>
    <a href="movie.html?id=${movie.imdbID}">En savoir plus</a>
  `;

  const posterImage = card.querySelector("img");
  if (posterImage) {
    posterImage.addEventListener("error", () => {
      const fallback = document.createElement("div");
      fallback.className = "no-poster";
      fallback.textContent = "Poster indisponible";
      posterImage.replaceWith(fallback);
    }, { once: true });
  }
  return card;
}

async function loadResults(reset) {
  const myRequest = ++requestId;

  if (reset) {
    results.innerHTML = "";
    page = 1;
    shownCount = 0;
    loadMoreBtn.hidden = true;
  }

  try {
    const data = await searchMovies(currentQuery, page);
    if (myRequest !== requestId) return;

    if (data.Response === "False") {
      if (reset) {
        message.textContent = data.Error === "Too many results."
          ? "Tapez plus de lettres pour affiner la recherche."
          : "Aucun résultat pour cette recherche.";
      }
      loadMoreBtn.hidden = true;
      return;
    }

    const total = Number(data.totalResults);
    message.textContent = `${total} résultat(s)`;
    data.Search.forEach((movie) => results.appendChild(createCard(movie)));
    shownCount += data.Search.length;
    loadMoreBtn.hidden = shownCount >= total;
  } catch (error) {
    console.error("Erreur de recherche :", error);
    message.textContent = "Erreur lors de la recherche.";
  }
}





input.addEventListener("input", () => {
  clearTimeout(timer);
  const query = input.value.trim();

  if (query === "") {
    requestId++;
    results.innerHTML = "";
    message.textContent = "";
    loadMoreBtn.hidden = true;
    return;
  }

  timer = setTimeout(() => {
    currentQuery = query;
    loadResults(true);
  }, 300);
});

document.querySelectorAll(".search-suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.query;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  });
});

loadMoreBtn.addEventListener("click", () => {
  page++;
  loadResults(false);
});
