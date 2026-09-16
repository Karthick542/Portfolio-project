const Experience = () => {
  const experiences = [
    {
      role: 'Web Development Intern',
      company: 'Nexyuga Innovation Pvt Limited',
      location: 'Tiruchengode, Tamil Nadu',
      period: 'June 2026 – Present',
      badge: 'Current Role',
      type: 'work',
      highlights: [
        'Built and maintained responsive UI components using React.js and React Hooks (useState, useEffect) under the guidance of senior developers.',
        'Integrated REST APIs to fetch and display dynamic data, and implemented search and filter functionality in a live React.js project.',
        'Collaborated on component modularity, state management, and ensuring clean, readable code across project modules.'
      ],
      skills: ['React.js', 'React Hooks', 'REST API Integration', 'Component Architecture', 'UI/UX']
    }
  ];

  const education = [
    {
      degree: 'B.E in Electronics and Communication Engineering',
      institution: 'K.S.Rangasamy College Of Technology',
      location: 'Namakkal, Tamil Nadu',
      period: 'Sep 2020 – May 2024',
      badge: '7.6 CGPA',
      type: 'education',
      highlights: [
        'Graduated with a 7.6 CGPA, building strong analytical skills, algorithmic logic, and technical foundations.',
        'Specialized in frontend web development technologies, self-driven hands-on projects, and modern software practices.'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Career Journey</span>
          <h2 className="section-title">Experience & Education</h2>
          <p>My professional internship experience and formal engineering education background.</p>
        </div>

        <div className="experience-grid">
          {/* Work Experience Column */}
          <div className="timeline-column">
            <div className="timeline-column-header">
              <div className="timeline-header-icon work-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                </svg>
              </div>
              <h3 className="timeline-column-title">Work Experience</h3>
            </div>

            <div className="timeline-list">
              {experiences.map((exp, index) => (
                <div key={index} className="timeline-card glass-card">
                  <div className="timeline-badge-row">
                    <span className="timeline-period">{exp.period}</span>
                    <span className="timeline-tag current-badge">{exp.badge}</span>
                  </div>

                  <h4 className="timeline-role">{exp.role}</h4>
                  <div className="timeline-company-row">
                    <span className="timeline-company">{exp.company}</span>
                    <span className="timeline-bullet">•</span>
                    <span className="timeline-location">{exp.location}</span>
                  </div>

                  <ul className="timeline-bullets">
                    {exp.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>

                  <div className="timeline-skills">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="timeline-skill-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="timeline-column">
            <div className="timeline-column-header">
              <div className="timeline-header-icon edu-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                </svg>
              </div>
              <h3 className="timeline-column-title">Education</h3>
            </div>

            <div className="timeline-list">
              {education.map((edu, index) => (
                <div key={index} className="timeline-card glass-card">
                  <div className="timeline-badge-row">
                    <span className="timeline-period">{edu.period}</span>
                    <span className="timeline-tag cgpa-badge">{edu.badge}</span>
                  </div>

                  <h4 className="timeline-role">{edu.degree}</h4>
                  <div className="timeline-company-row">
                    <span className="timeline-company">{edu.institution}</span>
                    <span className="timeline-bullet">•</span>
                    <span className="timeline-location">{edu.location}</span>
                  </div>

                  <ul className="timeline-bullets">
                    {edu.highlights.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
