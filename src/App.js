import Navbar from "./Navbar";
import MovieCard from "./MovieCard";
import DotGrid from "./DotGrid";
import FeaturedMovie from "./FeaturedMovie"; 
import "./MovieCard.css";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import InfiniteMovies from "./InfiniteMovies";




function App() {
  // 🎬 Movie data
  const movies = [
    {
      title: "Inception",
      releaseDate: "2010-07-16",
      description: "A skilled thief enters dreams to steal secrets and plant ideas.",
      posterURL: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SY679_.jpg",
    },
    {
      title: "Interstellar",
      releaseDate: "2014-11-07",
      description:
        "A team travels through a wormhole in search of a new home for humanity.",
      posterURL: "https://m.media-amazon.com/images/I/A1JVqNMI7UL._AC_SL1500_.jpg",
    },
    {
      title: "The Dark Knight",
      releaseDate: "2008-07-18",
      description: "Batman faces the Joker in a battle for Gotham’s soul.",
      posterURL:
        "https://m.media-amazon.com/images/S/pv-target-images/e9a43e647b2ca70e75a3c0af046c4dfdcd712380889779cbdc2c57d94ab63902.jpg",
    },
  ];

  return (
    <>
      <div className="App">
        {/* 🌌 Global DotGrid background */}
        <DotGrid
          dotSize={5}
          gap={18}
          baseColor="#2a1759"
          activeColor="#8b5cf6"
          proximity={120}
          shockRadius={250}
          shockStrength={5}
          resistance={750}
          returnDuration={1.5}
        />

        {/* 🔹 Page Content */}
        <div className="app-content" style={{ position: "relative", zIndex: 1 }}>
          {/* 🔹 Navbar */}
          <Navbar />

          {/* 🔹 HERO SECTION — Image background */}
          <div
          id="home"
  style={{
    position: "relative",
    width: "100%",
    height: "100vh",

    /* Background */
    backgroundImage: "url('https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1950&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",

    /* Fade-out mask */
    WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskSize: "cover",
    maskImage: "linear-gradient(to bottom, rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%)",
    maskRepeat: "no-repeat",
    maskSize: "cover",


    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    color: "white",
  }}
>

            <div
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                padding: "2rem",
                borderRadius: "1rem",
                marginTop: "-12rem",
              }}
            >
              <button
                style={{
                  padding: "0.5rem 1.25rem",
                  borderRadius: "9999px",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  background: "#1e1e2e",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                ✨ New Era
              </button>

              <h1
                style={{
                  fontSize: "2.8rem",
                  fontWeight: 800,
                  lineHeight: "1.4",
                  marginTop: "1.5rem",
                  textShadow: "0 0 20px rgba(255,255,255,0.3)",
                }}
              >
                MovieMate :
                <br /> Discover Must-Watch Movies !
              </h1>

              <div style={{ display: "flex", gap: "1rem", marginTop: "2rem", justifyContent: "center" }}>
                <button
                  style={{
                    padding: "0.75rem 1.5rem",
                    borderRadius: "9999px",
                    background: "white",
                    color: "black",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Get Started
                </button>
                <button
                  style={{
                    padding: "0.75rem 1.5rem",
                    borderRadius: "9999px",
                    background: "#7c3aed",
                    color: "white",
                    fontWeight: 700,
                    border: "1px solid rgba(255,255,255,0.1)",
                    cursor: "pointer",
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* ✅ Featured Movie Section */}
          <FeaturedMovie />

          {/* 🔹 Top 3 Movies Section */}
          <section id="top"  style={{ padding: "4rem 0", background: "transparent", color: "#fff" }}>
            <h1 className="text-center  text-3xl fw-bold dd">
              Top 3 Must-Watch Movies
            </h1>

            <div className="container">
              <div className="row g-4 justify-content-center">
                {movies.map((movie, index) => (
                  <div
                    key={index}
                    className="col-xs-12 col-sm-6 col-md-4 d-flex justify-content-center"
                  >
                    <MovieCard movie={movie} />
                  </div>
                ))}
              </div>
            </div>
          </section>
           <InfiniteMovies />
           <ContactSection />
           <Footer />

        </div>
      </div>
    </>
  );
}

export default App;
