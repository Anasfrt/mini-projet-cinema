import { searchMovies, getMovieByTitle, getMovieById } from "./api.js";

// Films que je considère en tendance
const TRENDING_TITLES = [
  "Deadpool & Wolverine",
  "Inside Out 2",
  "Dune: Part Two",
  "Joker: Folie à Deux",
  "Gladiator II"
];

const container = document.getElementById("movies");
const loadMoreBtn = document.getElementById("load-more");
const shown = new Set(); // évite les doublons
let page = 1;




function addCard(movie) {
  if (movie.Response === "False" || shown.has(movie.imdbID)) return;
  shown.add(movie.imdbID);

  const poster = movie.Poster !== "N/A"
    ? `<img src="${movie.Poster}" alt="Poster de ${movie.Title}">`
    : `<div class="no-poster">Pas de poster</div>`;
  const plot = movie.Plot && movie.Plot !== "N/A" ? movie.Plot : "";

  const card = document.createElement("article");
  card.className = "movie-card";
  card.innerHTML = `
    ${poster}
    <h3>${movie.Title}</h3>
    <p class="plot">${plot}</p>
    <a href="movie.html?id=${movie.imdbID}">En savoir plus</a>
  `;
  container.appendChild(card);
}




async function loadTrending() {
  const movies = await Promise.all(TRENDING_TITLES.map((t) => getMovieByTitle(t)));
  movies.forEach(addCard);
}



async function loadMore2024() {
  loadMoreBtn.disabled = true;
  try {
    // OMDb exige un mot-clé : "the" renvoie beaucoup de films de 2024
    const data = await searchMovies("the", page, "2024");
    if (data.Response === "False") {
      loadMoreBtn.hidden = true;
      return;
    }
    const details = await Promise.all(
      data.Search.filter((m) => !shown.has(m.imdbID)).map((m) => getMovieById(m.imdbID, "short"))
    );
    details.forEach(addCard);
    page++;
  } catch (error) {
    console.error("Erreur de chargement :", error);
  }
  loadMoreBtn.disabled = false;
}



loadMoreBtn.addEventListener("click", loadMore2024);
loadTrending();