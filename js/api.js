const API_KEY = "d7d39f0";
const BASE_URL = "https://www.omdbapi.com/";

// Recherche par titre (page = 1, 2, 3... ; year optionnel)
export async function searchMovies(query, page = 1, year = "") {
  const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&page=${page}${year ? `&y=${year}` : ""}`;
  const response = await fetch(url);
  return response.json();
}

// Détails d'un film par son imdbID
export async function getMovieById(id) {
  const url = `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
  const response = await fetch(url);
  return response.json();
}