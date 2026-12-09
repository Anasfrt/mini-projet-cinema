import { getMovieById } from "./api.js";

const message = document.getElementById("message");
const movieSection = document.getElementById("movie");

const MONTHS = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12"
};





function formatDate(date) {
  if (!date || date === "N/A") return "Non disponible";
  const [day, month, year] = date.split(" ");
  return `${day.padStart(2, "0")}/${MONTHS[month]}/${year}`;
}

async function showMovie() {
  const id = new URLSearchParams(window.location.search).get("id");
  if (!id) {
    message.textContent = "Aucun film sélectionné.";
    return;
  }

  try {
    const movie = await getMovieById(id, "full");
    if (movie.Response === "False") {
      message.textContent = "Film introuvable.";
      return;
    }

    document.title = `Cinéma - ${movie.Title}`;
    document.getElementById("title").textContent = movie.Title;
    document.getElementById("genre").textContent = movie.Genre;
    document.getElementById("actors").textContent = movie.Actors;
    document.getElementById("plot").textContent = movie.Plot;
    document.getElementById("dvd").textContent = formatDate(movie.DVD);

    const poster = document.getElementById("poster");
    if (movie.Poster !== "N/A") {
      poster.src = movie.Poster;
      poster.alt = `Poster de ${movie.Title}`;
      poster.addEventListener("error", () => {
        poster.hidden = true;
      }, { once: true });
    } else {
      poster.hidden = true;
    }

    const ratings = document.getElementById("ratings");
    if (movie.Ratings && movie.Ratings.length > 0) {
      movie.Ratings.forEach((r) => {
        const li = document.createElement("li");
        li.textContent = `${r.Source} : ${r.Value}`;
        ratings.appendChild(li);
      });
    } else {
      ratings.innerHTML = "<li>Aucune note disponible</li>";
    }

    movieSection.hidden = false;
  } catch (error) {
    console.error("Erreur de chargement :", error);
    message.textContent = "Erreur lors du chargement du film.";
  }
}

showMovie();
