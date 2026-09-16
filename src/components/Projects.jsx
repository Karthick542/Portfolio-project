import projectBluenest from '../assets/project-bluenest.png';
import projectAura from '../assets/project-aura.png';
import projectMoviemania from '../assets/project-moviemania.png';

const Projects = () => {
  const projects = [
    {
      title: 'BlueNest Resort & HomeStay',
      period: 'July 2026 – Aug 2026',
      image: projectBluenest,
      description: 'A responsive luxury resort and homestay website featuring intuitive room booking flow, interactive gallery, and curated nature experience guides.',
      tags: ['React.js', 'CSS Grid', 'Flexbox', 'SPA'],
      github: 'https://github.com/Karthick542/BlueNets-Resort',
      demo: 'https://blue-nets-resort.vercel.app/'
    },
    {
      title: 'Aura E-Commerce Catalog',
      period: 'May 2026 – June 2026',
      image: projectAura,
      description: 'Dynamic e-commerce catalog featuring real-time product filtering, category queries, and asynchronous REST API integration with robust error handling.',
      tags: ['React.js', 'REST API', 'Fetch API', 'CSS3'],
      github: 'https://github.com/Karthick542/Aura-Product_listing-project',
      demo: 'https://aura-product-listing-project.vercel.app/'
    },
    {
      title: 'MovieMania Explorer',
      period: 'April 2026 – May 2026',
      image: projectMoviemania,
      description: 'Cinematic single-page application leveraging TMDB REST API, live search with React Hooks (useState, useEffect), and reactive movie details.',
      tags: ['React.js', 'TMDB API', 'Hooks', 'Vercel'],
      github: 'https://github.com/Karthick542/Movie-Explorer_Application',
      demo: 'https://movie-explorer-application.vercel.app/'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Portfolio Showcase</span>
          <h2 className="section-title">Key Projects</h2>
          <p>Featured frontend applications demonstrating modular React components, REST API integrations, and responsive UI design.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-image-wrapper">
                <img 
                  src={project.image} 
                  alt={`${project.title} Preview`} 
                  className="project-preview-img"
                  loading="lazy"
                />
                <div className="project-image-overlay"></div>
                <span className="project-date-pill">{project.period}</span>
              </div>
              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link project-link-primary"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="project-link project-link-secondary"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
