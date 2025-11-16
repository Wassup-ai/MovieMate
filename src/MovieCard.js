// src/MovieCard.js
import React, { useEffect, useRef } from "react";
import "./MovieCard.css";

const MovieCard = ({ movie, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            card.style.animationDelay = `${index * 0.15}s`; // WATERFALL EFFECT
            card.classList.add("jaw-card");
          } else {
            card.classList.remove("jaw-card");
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(card);

    return () => observer.disconnect();
  }, [index]);

  return (
    <div className="movie-card jaw-hidden" ref={cardRef}>
      <img src={movie.posterURL} alt={movie.title} />
      <div className="movie-info">
        <h4>{movie.title}</h4>
        <p>Release Date: {movie.releaseDate}</p>
        <p>{movie.description}</p>
      </div>
    </div>
  );
};

export default MovieCard;
