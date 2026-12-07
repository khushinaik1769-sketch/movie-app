import "../styles/about.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
       <div className="about-hero-content">
     <h1>About MovieApp 🎬</h1>
          <p>
           Discover your favourite movies and explore
       the world of cinema.
      </p>
       </div>
     </section>
      <section className="about-section">
        <div className="about-card">
          <h2>🎬 What is MovieApp?</h2>
                    <p>
            MovieApp is a movie discovery application built
            using React.js and the OMDb API. It allows users
            to search for movies and view detailed information
            about their favourite movies.
          </p>
        </div>
        <div className="about-card">
          <h2>✨ Features</h2>
          <ul>
            <li>🔍 Search for movies</li>
            <li>🎬 Browse movie posters</li>
            <li>⭐ View IMDb ratings</li>
            <li>📅 View movie release year</li>
            <li>📝 Read movie descriptions</li>
            <li>📱 Responsive design</li>
          </ul>
        </div>
        <div className="about-card">
          <h2>⚛️ Technologies Used</h2>
          <div className="tech-list">
            <span>React.js</span>
            <span>JavaScript</span>
            <span>CSS</span>
            <span>React Router</span>
            <span>OMDb API</span>
            <span>Vite</span>
          </div>
        </div>
      </section>
      <section className="mission">
        <h2>🎥 Our Goal</h2>
        <p>
          Our goal is to provide a simple and enjoyable
          platform where users can quickly discover movies,
          explore their details and find something interesting
          to watch.
        </p>
      </section>
      <footer className="about-footer">
        <p>
          © 2026 MovieApp. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}
export default About;