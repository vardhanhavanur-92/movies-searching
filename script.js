const searchInput = document.querySelector(".search-box input");
const searchButton = document.querySelector(".search-box button");
const movieCards = document.querySelectorAll(".card");

function searchMovies() {
    const searchText = searchInput.value.toLowerCase().trim();

    movieCards.forEach(card => {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const genre = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(searchText) || genre.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

searchButton.addEventListener("click", searchMovies);

searchInput.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        searchMovies();
    }
});

const watchButtons = document.querySelectorAll(".watch");

watchButtons.forEach(button => {
    button.addEventListener("click", function () {
        const movieName = this.parentElement.querySelector("h3").textContent;

        alert("🎬 You selected: " + movieName + "\n\nStreaming feature coming soon!");
    });
});


const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (href.startsWith("#")) {
            e.preventDefault();

            const section = document.querySelector(href);

            if (section) {
                section.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});


const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "#000";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.6)";
    } else {
        header.style.boxShadow = "none";
    }
});


window.addEventListener("load", () => {
    console.log("🎬 Welcome to MovieHub!");
});