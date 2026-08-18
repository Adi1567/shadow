const API_KEY = "2bcdd2ee";

async function searchMovie() {

    const movieName = document.getElementById("movieInput").value.trim();
    const movieContainer = document.getElementById("movieContainer");
    const message = document.getElementById("message");

    if (movieName === "") {
        message.textContent = "Please enter a movie name.";
        movieContainer.innerHTML = "";
        return;
    }

    message.textContent = "Searching...";
    movieContainer.innerHTML = "";

    try {

        // Search movies
        const searchURL =
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(movieName)}`;

        const searchResponse = await fetch(searchURL);
        const searchData = await searchResponse.json();

        if (searchData.Response === "False") {
            message.textContent = searchData.Error || "Movie not found.";
            return;
        }

        message.textContent = "Loading movie details...";

        // Get full movie information
        const movies = await Promise.all(
            searchData.Search.map(async (movie) => {

                const detailURL =
                    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=short`;

                const response = await fetch(detailURL);

                return await response.json();
            })
        );

        message.textContent = "";

        movies.forEach(movie => {

            const card = document.createElement("div");
            card.className = "movie-card";

            const poster =
                movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300x450?text=No+Poster";

            const rating =
                movie.imdbRating !== "N/A"
                    ? `⭐ ${movie.imdbRating}/10`
                    : "⭐ Rating unavailable";

            card.innerHTML = `
                <img
                    src="${poster}"
                    alt="${movie.Title}"
                >

                <div class="movie-info">

                    <h2>${movie.Title}</h2>

                    <p>
                        <strong>Year:</strong>
                        ${movie.Year}
                    </p>

                    <p>
                        <strong>Genre:</strong>
                        ${movie.Genre}
                    </p>

                    <p class="rating">
                        <strong>IMDb:</strong>
                        ${rating}
                    </p>

                    <p>
                        <strong>Runtime:</strong>
                        ${movie.Runtime}
                    </p>

                    <p>
                        <strong>Director:</strong>
                        ${movie.Director}
                    </p>

                    <p>
                        <strong>Actors:</strong>
                        ${movie.Actors}
                    </p>

                    <button
                        class="trailer-btn"
                        onclick="openTrailer('${movie.imdbID}', '${encodeURIComponent(movie.Title)}')"
                    >
                        ▶ Watch Trailer
                    </button>

                </div>
            `;

            movieContainer.appendChild(card);
        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Something went wrong. Check your API key.";
    }
}


// Open trailer popup
function openTrailer(imdbID, movieTitle) {

    const trailerURL =
        `https://www.youtube.com/results?search_query=${movieTitle}+official+trailer`;

    const trailerWindow = window.open(
        trailerURL,
        "_blank"
    );

    if (!trailerWindow) {
        alert("Please allow pop-ups for this website.");
    }
}