import karthickImg from '../assets/karthick.jpg';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get to know me</span>
          <h2 className="section-title">About Me</h2>
          <p>A motivated Frontend Developer passionate about crafting responsive, component-driven web applications.</p>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-avatar-frame">
              <div className="about-avatar">
                <img 
                  src={karthickImg} 
                  alt="Karthick - Frontend Developer" 
                  className="about-avatar-img" 
                />
                <div className="about-avatar-overlay">
                  <h4>Karthick</h4>
                  <p>Frontend Developer</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-content">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Motivated Frontend Developer
            </h3>
            <p className="about-bio">
              Motivated Frontend Developer with a strong foundation in <strong>React.js</strong>, <strong>JavaScript (ES6+)</strong>, 
              <strong>HTML5</strong>, and <strong>CSS3</strong>. Experienced in building responsive, component-based 
              single-page applications (SPAs) and integrating REST APIs. Skilled in React Hooks (<code>useState</code>, <code>useEffect</code>), 
              reusable UI components, and modern frontend development practices. Passionate about delivering user-friendly 
              interfaces with clean, maintainable code.
            </p>

            <div className="about-stats">
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text">7.6</span>
                <span className="stat-label">CGPA (B.E ECE)</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text">3+</span>
                <span className="stat-label">Featured Projects</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text text-stat">React.js</span>
                <span className="stat-label">Core Specialization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
