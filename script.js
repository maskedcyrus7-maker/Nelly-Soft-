
/* =================================
   NELLY SOFT MOVIES
   WEBSITE FUNCTIONALITY
================================= */

// Movie collection
// These are demonstration entries.
// Replace them with movies you have permission to distribute.

const movies = [
  {
    id: 1,
    title: "The Last Journey",
    category: "Action",
    year: 2025,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500",
    description: "An action-packed cinematic adventure."
  },
  {
    id: 2,
    title: "Love Forever",
    category: "Romance",
    year: 2025,
    image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500",
    description: "A romantic story about love and destiny."
  },
  {
    id: 3,
    title: "Dark Secrets",
    category: "Drama",
    year: 2024,
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500",
    description: "A mysterious drama full of unexpected events."
  },
  {
    id: 4,
    title: "The Adventure",
    category: "Adventure",
    year: 2025,
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500",
    description: "An exciting adventure into the unknown."
  },
  {
    id: 5,
    title: "Funny Days",
    category: "Comedy",
    year: 2024,
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
    description: "A light-hearted comedy."
  },
  {
    id: 6,
    title: "Night Shadows",
    category: "Horror",
    year: 2025,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
    description: "A chilling mystery."
  }
];

// Website elements
const movieList = document.getElementById("movieList");
const movieSearch = document.getElementById("movieSearch");
const noMovies = document.getElementById("noMovies");
const categoryButtons = document.querySelectorAll(".category-btn");
const subscribeButton = document.getElementById("subscribeButton");

// Current selected category
let selectedCategory = "All";

// Subscription settings
const SUBSCRIPTION_PRICE = 5000;
const SUBSCRIPTION_DAYS = 30;

// Display movies
function displayMovies(movieArray) {

  movieList.innerHTML = "";

  if (movieArray.length === 0) {
    noMovies.hidden = false;
    return;
  }

  noMovies.hidden = true;

  movieArray.forEach(movie => {

    const card = document.createElement("article");
    card.className = "movie-card";

    const image = document.createElement("img");
    image.src = movie.image;
    image.alt = movie.title;
    image.loading = "lazy";

    image.onerror = function () {
      this.style.display = "none";
    };

    const info = document.createElement("div");
    info.className = "movie-info";

    const title = document.createElement("h3");
    title.textContent = movie.title;

    const details = document.createElement("p");
    details.textContent = movie.category + " • " + movie.year;

    const description = document.createElement("p");
    description.textContent = movie.description;

    const button = document.createElement("button");
    button.textContent = "View Details";

    button.addEventListener("click", () => {
      showMovieDetails(movie);
    });

    info.append(title, details, description, button);
    card.append(image, info);

    movieList.appendChild(card);

  });
}

// Search and category filtering
function filterMovies() {

  const searchText = movieSearch.value
    .trim()
    .toLowerCase();

  const filteredMovies = movies.filter(movie => {

    const matchesSearch =
      movie.title.toLowerCase().includes(searchText) ||
      movie.category.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "All" ||
      movie.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  displayMovies(filteredMovies);
}

// Search listener
movieSearch.addEventListener("input", filterMovies);

// Category listeners
categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    selectedCategory = button.dataset.category;

    categoryButtons.forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    filterMovies();

  });

});

// Movie details
function showMovieDetails(movie) {

  alert(
    movie.title +
    "\n\nCategory: " + movie.category +
    "\nYear: " + movie.year +
    "\n\n" + movie.description
  );

}

// Subscription button
subscribeButton.addEventListener("click", () => {

  alert(
    "NELLY SOFT MOVIES PREMIUM\n\n" +
    "Subscription: UGX " + SUBSCRIPTION_PRICE +
    "\nDuration: " + SUBSCRIPTION_DAYS + " days\n\n" +
    "MTN Mobile Money and Airtel Money payment integration " +
    "will be connected through a secure payment backend."
  );

});

// Current year
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// Initial display
displayMovies(movies);

// Select All Movies by default
document.querySelector('[data-category="All"]')
  .classList.add("active");

console.log("Nelly Soft Movies initialized successfully.");
