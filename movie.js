const apiKey = "930861a1";

// LOGIN FUNCTION
function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");
   const successMsg = document.getElementById("successMsg");

  errorMsg.innerText = "";
  successMsg.innerText = "";

  if (!email || !password) {
    errorMsg.innerText = "Please enter email and password 🙂";
    return;
  }

  fetch("http://localhost:3000/users")
    .then(res => res.json())
    .then(data => {
      const user = data.find(
        u => u.email === email && u.password === password
      );

      if (user) {
        successMsg.innerText = "Login successful ✅";
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("moviePage").style.display = "block";
      } else {
        errorMsg.innerText = "Invalid email or password ❌";
      }
    })
    .catch(() => {
      errorMsg.innerText = "Error connecting to server. Try again.";
    });
}



function searchMovies() {
  const movieName = document.getElementById("searchInput").value.trim();
  const movieList = document.getElementById("movieList");
  const noMovie = document.getElementById("noMovie");

  // Clear previous results + message
  movieList.innerHTML = "";
  noMovie.innerText = "";

  if (!movieName) {
    noMovie.innerText = "Please enter a movie name 🙂";
    return;
  }

  fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(movieName)}`)
    .then(res => res.json())
    .then(data => {
      if (data && data.Response === "True" && Array.isArray(data.Search)) {
        data.Search.forEach(movie => {
          const card = document.createElement("div");
          card.className = "card";

          const poster =
            movie.Poster && movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image";

          const imdbLink = `https://www.imdb.com/title/${movie.imdbID}/`;

          card.innerHTML = `
            <img 
              src="${poster}" 
              alt="${movie.Title}" 
              class="poster"
              style="cursor:pointer;"
              onclick="window.open('${imdbLink}', '_blank')"
            >
            <h4>${movie.Title}</h4>
            <p class="meta">${movie.Year}</p>
            <p class="type">Type: ${movie.Type}</p>

            <button onclick="openYouTube('${movie.Title}', 'trailer')">
              Watch Trailer
            </button>

            <button onclick="openYouTube('${movie.Title}', 'song')">
              Watch Song
            </button>

            <a href="${imdbLink}" target="_blank" style="display:block; margin-top:6px; color:#22c55e; text-decoration:none;">
              View on IMDb
            </a>
          `;

          movieList.appendChild(card);
        });
      } else {
        noMovie.innerText = data.Error || "Movie not available 😢";
      }
    })
    .catch(err => {
      console.error(err);
      noMovie.innerText = "Error fetching movies. Please try again.";
    });
}

function openYouTube(title, type) {
  let query = "";

  if (type === "trailer") {
    query = title + " trailer";
  } else if (type === "song") {
    query = title + " song";
  }

  const url =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(query);

  window.open(url, "_blank");
}

card.innerHTML = `
  <img 
    src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Image'}"
    alt="${movie.Title}"
    class="poster"
    onclick="openYouTube('${movie.Title}', 'trailer')"
  >

  <h4>${movie.Title}</h4>
  <p>${movie.Year}</p>

  <button onclick="openYouTube('${movie.Title}', 'trailer')">
    Watch Trailer
  </button>

  <button onclick="openYouTube('${movie.Title}', 'song')">
    Watch Song
  </button>
`;