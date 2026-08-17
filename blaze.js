alert("JavaScript is connected!");

const API_KEY = "4c834221";

const input = document.getElementById("movieInput");
const button = document.getElementById("searchBtn");
const movieContainer = document.getElementById("movieContainer");
const loading = document.getElementById("loading");

button.addEventListener("click", async function () {

    const title = input.value.trim();

    if (title === "") {
        alert("Please enter a movie name");
        return;
    }

    loading.classList.remove("hidden");

    try {

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&t=${encodeURIComponent(title)}`
        );

        const data = await response.json();

        console.log(data);

        loading.classList.add("hidden");

        if (data.Response === "False") {
            movieContainer.innerHTML =
                "<h2>Movie not found 😢</h2>";
            return;
        }

        movieContainer.innerHTML = `
            <div class="movie-card">

                <img src="${data.Poster}" alt="${data.Title}">

                <h2>${data.Title}</h2>

                <p>Release Year: ${data.Year}</p>

                <p>Rating: ⭐ ${data.imdbRating}</p>

                <p>Plot: ${data.Plot}</p>

            </div>
        `;

    } catch (error) {

        loading.classList.add("hidden");

        console.error(error);

        movieContainer.innerHTML =
            "<h2>Something went wrong.</h2>";
    }

});