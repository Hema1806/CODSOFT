import inception from "../assets/inception.jpg";
import interstellar from "../assets/interstellar.jpg";
import darkknight from "../assets/darkknight.jpg";
import endgame from "../assets/endgame.jpg";
import titanic from "../assets/titanic.jpg";
import notebook from "../assets/notebook.jpg";

const movies = [
  {
    id: 1,
    title: "Inception",
    genre: "Sci-Fi",
    rating: 8.8,
    poster: inception,
  },
  {
    id: 2,
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 8.7,
    poster: interstellar,
  },
  {
    id: 3,
    title: "The Dark Knight",
    genre: "Action",
    rating: 9.0,
    poster: darkknight,
  },
  {
    id: 4,
    title: "Avengers Endgame",
    genre: "Action",
    rating: 8.4,
    poster: endgame,
  },
  {
    id: 5,
    title: "Titanic",
    genre: "Romance",
    rating: 7.9,
    poster: titanic,
  },
  {
    id: 6,
    title: "The Notebook",
    genre: "Romance",
    rating: 7.8,
    poster: notebook,
  },
];

export default movies;