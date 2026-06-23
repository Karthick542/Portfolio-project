const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get to know me</span>
          <h2 className="section-title">About Me</h2>
          <p>Here is a little background about who I am and my credentials.</p>
        </div>

        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-avatar-frame">
              <div className="about-avatar">
                <svg className="avatar-icon-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="72" width="50" height="4" rx="2" fill="var(--text-muted)" />
                  <path d="M30 76H70L67 80H33L30 76Z" fill="var(--text-muted)" />
                  <circle cx="50" cy="42" r="30" fill="var(--primary-glow)" stroke="var(--primary)" strokeWidth="1" />
                  <path d="M32 68C32 58 40 54 50 54C60 54 68 58 68 68" stroke="var(--primary)" strokeWidth="2.5" fill="var(--bg-secondary)" />
                  <circle cx="50" cy="40" r="10" stroke="var(--primary)" strokeWidth="2.5" fill="var(--bg-secondary)" />
                  <text x="18" y="42" fill="var(--secondary)" fontSize="12" fontWeight="bold" fontFamily="monospace">&lt;</text>
                  <text x="74" y="42" fill="var(--secondary)" fontSize="12" fontWeight="bold" fontFamily="monospace">/&gt;</text>
                </svg>
                <h4>Karthick</h4>
                <p>Frontend Developer</p>
              </div>
            </div>
          </div>

          <div className="about-content">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
              Graduated Engineer & Aspiring Developer
            </h3>
            <p className="about-bio">
              Hi, I'm Karthick! I am a BE Graduate in Electronics and Communication Engineering (2024) 
              and an aspiring Frontend Developer. I have a deep passion for building interactive, responsive 
              web applications using modern frameworks like React.js. I focus on writing clean, semantic markup, 
              well-structured styles, and maintaining organized development workflows with Git and GitHub.
            </p>

            <div className="about-stats">
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text">2024</span>
                <span className="stat-label">ECE Graduate</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text">React</span>
                <span className="stat-label">Specialist Focus</span>
              </div>
              <div className="stat-card glass-card">
                <span className="stat-num gradient-text">100%</span>
                <span className="stat-label">Aspiring Dev</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
