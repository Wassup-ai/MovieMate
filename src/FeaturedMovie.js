// src/FeaturedMovie.js
import React, { useEffect, useRef } from "react";
import "./FeaturedMovie.css";

export default function FeaturedMovie() {
  const featuredRef = useRef(null);

  useEffect(() => {
    const section = featuredRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // When entering section
          if (entry.isIntersecting) {
            section.classList.add("reveal-now");

            // Stagger animation for children
            const children = section.querySelectorAll(
              ".featured-image, .featured-info > *"
            );

            children.forEach((child, index) => {
              child.style.animationDelay = `${index * 0.12}s`;
            });
          } 
          // When leaving section → fade out
          else {
            section.classList.remove("reveal-now");
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const featured = {
    title: "Oppenheimer",
    releaseDate: "2023-07-21",
    description:
      "The story of J. Robert Oppenheimer and his pivotal role in the development of the atomic bomb during World War II.",
    posterURL:
      "https://tse2.mm.bing.net/th/id/OIP.fZoBEzk6so-Pj033wxwmNwHaLH?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
  };

  return (
    <section id="featured" className="featured-movie hidden-featured" ref={featuredRef}>
      <div className="featured-content">
        <div className="featured-image">
          <img src={featured.posterURL} alt={featured.title} />
        </div>

        <div className="featured-info">
          <h2>🎥 Featured Movie of the Week</h2>
          <h1>{featured.title}</h1>
          <p className="release-date">Release Date: {featured.releaseDate}</p>
          <p className="description">{featured.description}</p>

          <div className="buttons">
            <button className="watch-btn">▶ Watch Now</button>
            <button className="details-btn">More Info</button>
          </div>
        </div>
      </div>
    </section>
  );
}
