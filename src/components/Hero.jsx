const Hero = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="orb orb-primary"></div>
      <div className="orb orb-secondary"></div>

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-welcome">Hello there, I'm</span>
          <h1 className="hero-title">
            Karthick <br />
            <span className="gradient-text">Frontend Developer</span>
          </h1>
          <p className="hero-subtitle">
            I build responsive, high-performance, and visually appealing web interfaces. 
            Focused on crafting accessible and user-centric digital experiences using modern frontend technologies.
          </p>

          <div className="hero-buttons">
            <a 
              href="/Frontend_Resume_Karthick.pdf"         
              download="Karthick_Resume.pdf" 
              className="btn btn-primary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download Resume
            </a>
            <a 
              href="/Frontend_Resume_Karthick.pdf" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              View Resume
            </a>
          </div>

          <div className="hero-socials">
            <a 
              href="https://github.com/Karthick542" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              aria-label="GitHub Profile"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a 
              href="https://www.linkedin.com/in/karthickk07/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              aria-label="LinkedIn Profile"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-visual animate-float">
          <svg className="svg-graphic" width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="160" stroke="url(#paint0_linear)" strokeWidth="2" strokeDasharray="10 15" opacity="0.3" />
            <circle cx="200" cy="200" r="120" stroke="url(#paint1_linear)" strokeWidth="3" strokeDasharray="5 5" />
            <path d="M120 200H280" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            <path d="M200 120V280" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
            <polygon points="200,150 243,175 243,225 200,250 157,225 157,175" stroke="var(--primary)" strokeWidth="2" fill="rgba(99, 102, 241, 0.05)" />
            <circle cx="200" cy="200" r="40" fill="url(#paint2_linear)" />
            <circle cx="200" cy="200" r="20" fill="var(--bg-primary)" />
            <circle cx="120" cy="200" r="6" fill="var(--accent)" />
            <circle cx="280" cy="200" r="6" fill="var(--secondary)" />
            <circle cx="200" cy="120" r="6" fill="var(--primary)" />
            <circle cx="200" cy="280" r="6" fill="var(--accent)" />
            <defs>
              <linearGradient id="paint0_linear" x1="40" y1="40" x2="360" y2="360" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--secondary)" />
              </linearGradient>
              <linearGradient id="paint1_linear" x1="80" y1="80" x2="320" y2="320" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent)" />
                <stop offset="1" stopColor="var(--primary)" />
              </linearGradient>
              <linearGradient id="paint2_linear" x1="160" y1="160" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--secondary)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
