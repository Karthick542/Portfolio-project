const Footer = () => {
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="footer-logo" onClick={(e) => handleScrollTo(e, 'home')}>
            DEV<span>.</span>
          </a>
          <ul className="footer-nav">
            <li>
              <a href="#home" onClick={(e) => handleScrollTo(e, 'home')} className="footer-link">
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleScrollTo(e, 'about')} className="footer-link">
                About
              </a>
            </li>
            <li>
              <a href="#skills" onClick={(e) => handleScrollTo(e, 'skills')} className="footer-link">
                Skills
              </a>
            </li>
            <li>
              <a href="#experience" onClick={(e) => handleScrollTo(e, 'experience')} className="footer-link">
                Experience
              </a>
            </li>
            <li>
              <a href="#projects" onClick={(e) => handleScrollTo(e, 'projects')} className="footer-link">
                Projects
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleScrollTo(e, 'contact')} className="footer-link">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Karthick. All rights reserved.</p>
          
          <button 
            className="back-to-top" 
            onClick={(e) => handleScrollTo(e, 'home')}
            aria-label="Back to Top"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
