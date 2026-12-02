const API_KEY = "d7d39f0";
const BASE_URL = "https://www.omdbapi.com/";

// Recherche par titre (page = 1, 2, 3... ; year optionnel)
export async function searchMovies(query, page = 1, year = "") {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie&page=${page}${year ? `&y=${year}` : ""}`;
  const response = await fetch(url);
  return response.json();
}

// Détails d'un film par son imdbID (plot: "short" ou "full")
export async function getMovieById(id, plot = "full") {
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=${plot}`;
  const response = await fetch(url);
  return response.json();
}

// Détails d'un film par son titre exact
export async function getMovieByTitle(title, plot = "short") {
  const url = `${BASE_URL}?apikey=${API_KEY}&t=${encodeURIComponent(title)}&plot=${plot}`;
  const response = await fetch(url);
  return response.json();
}