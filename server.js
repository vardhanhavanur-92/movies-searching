const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/home.html"));
});


const movies = [
    {
        id: 1,
        title: "Avengers",
        genre: "Action",
        rating: 8.5,
        year: 2019
    },
    {
        id: 2,
        title: "Batman",
        genre: "Action",
        rating: 8.2,
        year: 2022
    },
    {
        id: 3,
        title: "Interstellar",
        genre: "Sci-Fi",
        rating: 8.7,
        year: 2014
    },
    {
        id: 4,
        title: "Joker",
        genre: "Drama",
        rating: 8.4,
        year: 2019
    },
    {
        id: 5,
        title: "Spider-Man",
        genre: "Adventure",
        rating: 8.3,
        year: 2021
    },
    {
        id: 6,
        title: "Dune",
        genre: "Sci-Fi",
        rating: 8.1,
        year: 2021
    }
];


app.get("/api/movies", (req, res) => {
    res.json(movies);
});


app.get("/api/movies/:id", (req, res) => {
    const movie = movies.find(m => m.id == req.params.id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.json(movie);
});

app.listen(PORT, () => {
    console.log(`🎬 MovieHub Server is running!`);
    console.log(`🌐 http://localhost:${PORT}`);
});