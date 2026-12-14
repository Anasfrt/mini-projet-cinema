import { getMovieByTitle } from "./api.js";

// Films tendance
const TRENDING_TITLES = [
  "Deadpool & Wolverine",
  "Inside Out 2",
  "Dune: Part Two",
  "Joker: Folie à Deux",
  "Gladiator II"
];


const container = document.getElementById("movies");
const loadMoreBtn = document.getElementById("load-more");
const shown = new Set(); 
const MOVIES_2024 = [
  "The Fall Guy",
  "Furiosa: A Mad Max Saga",
  "Kingdom of the Planet of the Apes",
  "Twisters",
  "A Quiet Place: Day One",
  "Beetlejuice Beetlejuice",
  "Venom: The Last Dance",
  "Wicked",
  "Moana 2",
  "The Wild Robot",
  "Godzilla x Kong: The New Empire",
  "Bad Boys: Ride or Die"
];

let nextMovieIndex = 0;
const BATCH_SIZE = 5;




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
    <h3>${movie.Title} <span class="year">${movie.Year}</span></h3>
    <p class="plot">${plot}</p>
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
  container.appendChild(card);
}




async function loadTrending() {
  const message = document.getElementById("message");
  message.textContent = "Chargement des films...";
  try {
    const movies = await Promise.all(TRENDING_TITLES.map((t) => getMovieByTitle(t)));
    movies.forEach(addCard);
    message.textContent = movies.every((movie) => movie.Response === "False")
      ? "Les films sont momentanément indisponibles. Réessayez dans un instant."
      : "";
  } catch (error) {
    console.error("Erreur de chargement :", error);
    message.textContent = "Impossible de charger les films. Vérifiez votre connexion puis réessayez.";
  }
}



async function loadMore2024() {
  const batch = MOVIES_2024.slice(
    nextMovieIndex,
    nextMovieIndex + BATCH_SIZE
  );

  if (batch.length === 0) {
    loadMoreBtn.hidden = true;
    return;
  }

  loadMoreBtn.disabled = true;

  try {
    const movies = await Promise.all(
      batch.map((title) => getMovieByTitle(title, "short"))
    );

    const validMovies = movies.filter(
      (movie) =>
        movie.Response !== "False" &&
        movie.Year === "2024" &&
        !shown.has(movie.imdbID)
    );

    validMovies.forEach(addCard);
    nextMovieIndex += batch.length;

    if (nextMovieIndex >= MOVIES_2024.length) {
      loadMoreBtn.hidden = true;
    }
  } catch (error) {
    console.error("Erreur de chargement :", error);
  } finally {
    loadMoreBtn.disabled = false;
  }
}

loadMoreBtn.addEventListener("click", loadMore2024);
loadTrending();
