import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="hero-content">
        <p className="intro-tag">
          FULL STACK DEVELOPER FROM PRAYAGRAJ
        </p>

        <h1>
          Hi, I'm <span>Shivam Kesarwani</span>
        </h1>

        <h2>Building Web Experiences with MERN Stack</h2>

        <p className="hero-description">
          I am a Full Stack Developer passionate about building
          modern, responsive and user-friendly web applications.
          I enjoy turning ideas into real-world digital products
          using JavaScript and modern web technologies.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="btn">
            View My Projects
          </Link>

          <Link to="/contact" className="btn secondary-btn">
            Contact Me
          </Link>
        </div>

        <div className="hero-info">
          <div>
            <h3>6 Months</h3>
            <p>Internship Experience</p>
          </div>

          <div>
            <h3>MERN Stack</h3>
            <p>Development Skills</p>
          </div>

          <div>
            <h3>5+ Projects</h3>
            <p>Built & Developed</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;