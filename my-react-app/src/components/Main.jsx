import movies from "../components/movies.json";
import { useState, useEffect } from "react";

function Main() {

  const [selectedGenre, setSelectedGenre] = useState("");
  const [filteredMovies, setFilteredMovies] = useState(movies);

  useEffect(() => {
    selectedGenre === ""
      ? setFilteredMovies(movies)
      : setFilteredMovies(
          movies.filter(movie => movie.genre === selectedGenre)
        );
  }, [selectedGenre]);

  return (
    <main className="container my-5">

      <div className="row mb-4">
        <div className="col-4">
          <select
            className="form-select"
            value={selectedGenre}
            onChange={(event) => setSelectedGenre(event.target.value)}
          >
            <option value="">Tutti i generi</option>
            <option value="Fantascienza">Fantascienza</option>
            <option value="Thriller">Thriller</option>
            <option value="Romantico">Romantico</option>
            <option value="Azione">Azione</option>
          </select>
        </div>
      </div>

      <div className="row">
        {filteredMovies.map((movie, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card p-3">
              <h2>{movie.title}</h2>
              <p className="text-muted">{movie.genre}</p>
            </div>
          </div>
        ))}
      </div>

    </main>
  );
}

export default Main;