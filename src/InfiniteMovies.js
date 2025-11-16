// InfiniteMovies.js
import "./InfiniteMovies.css";

const movieList = [
  {
    title: "Avengers: Endgame",
    poster:
      "https://m.media-amazon.com/images/I/81ExhpBEbHL._AC_SL1500_.jpg",
  },
  {
    title: "Joker",
    poster:
      "https://tse4.mm.bing.net/th/id/OIP.4SzxxHd6AhrJIjmE39oKZwHaKe?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Avatar",
    poster:
      "https://tse1.mm.bing.net/th/id/OIP.cbwjzDJQMysPlTWtj9QHBAHaK8?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Tenet",
    poster:
      "https://th.bing.com/th/id/R.1ac2e26c51d27e78c10222fd893aed3d?rik=1e2AE7Mi8adMxg&pid=ImgRaw&r=0",
  },
  {
    title: "Dune",
    poster:
      "https://tse3.mm.bing.net/th/id/OIP.Vv54nZNNsHxTnOlyRg8SKQHaFm?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Demon Slayer -Kimetsu no Yaiba",
    poster:
      "https://www.themoviedb.org/t/p/original/lmBbGEOcH6wndWdgJQY1hSJ6mbJ.jpg",
  },
  {
    title: "The lord of the rings",
    poster:
      "https://th.bing.com/th/id/R.dddbfac02cc0e49b505003eade2f57b2?rik=R0YXVjn3zFd99A&riu=http%3a%2f%2f2.bp.blogspot.com%2f-djIuucN9UUM%2fTbKeWpumHrI%2fAAAAAAAAA70%2fZlNcrYG3G6I%2fs1600%2fThe-Lord-of-the-Rings-The-Return-of-the-King-movie-poster.jpg&ehk=aXfnYbLOfuTtBP%2fjyDOlhS4Ib6eC62C70xrgSvN%2b2NI%3d&risl=&pid=ImgRaw&r=0",
  },
  {
    title: "John Wick 4",
    poster:
      "https://th.bing.com/th/id/R.2a35b3b15afbf1c45cdd8173171df4a9?rik=FUP4SGjCbF%2bvZA&pid=ImgRaw&r=0",
  },
];

export default function InfiniteMovies() {
  // Duplicate the list once to get smooth infinite loop
  const scrollingMovies = [...movieList, ...movieList];

  return (
    <section id="trending" className="infinite-section">
      <h2 className="infinite-title">Trending Now</h2>

      <div className="infinite-wrapper">
        <div className="infinite-scroll">
          {scrollingMovies.map((movie, index) => (
            <button
              key={index}
              className="movie-item"
              href="#"
              title={movie.title}
            >
              <img src={movie.poster} alt={movie.title} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
