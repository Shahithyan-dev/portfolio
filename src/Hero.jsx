function Hero() {
  return (
    <section className="hero" id="hero">

      <div className="hero-content">

        <span className="hero-badge">
          🚀 Full Stack Developer
        </span>

        <h1 className="hero-content">
          Building Modern Web Applications
          with React, Node.js & MySQL
        </h1>

        <p className="hero-cont">
          Hi, I'm <strong>Shahithyan V</strong>, an aspiring Full Stack
          Developer and Electronics & Communication Engineering student.
          I specialize in creating responsive websites, e-commerce platforms,
          business applications, and database-driven solutions that deliver
          seamless user experiences.
        </p>

        <div className="hero-buttons">
          <button>View Projects</button>
          <a href="/resume.pdf" download>
          <button>Download Resume</button>
            </a>
        </div>

        <div className="hero-highlights">

          <div className="highlight-card">
            <h3>5+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="highlight-card">
            <h3>4+</h3>
            <p>Technologies Mastered</p>
          </div>

          <div className="highlight-card">
            <h3>100%</h3>
            <p>Passion for Development</p>
          </div>

        </div>

      </div>


      

    </section>
    
  );
}

export default Hero;