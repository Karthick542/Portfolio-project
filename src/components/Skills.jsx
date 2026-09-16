import antigravityImg from '../assets/antigravity.png';
import vscodeImg from '../assets/vscode.png';
import chatgptImg from '../assets/chatgpt.png';

const Skills = () => {
  const techStack = [
    {
      name: 'HTML5',
      glow: 'rgba(227, 79, 38, 0.5)',
      icon: (
        <svg viewBox="0 0 512 512" className="tech-logo-svg">
          <path fill="#E34F26" d="M71 460 L30 0 481 0 440 460 255 512" />
          <path fill="#EF652A" d="M256 472 L405 431 440 37 256 37" />
          <path fill="#EBEBEB" d="M256 208 L181 208 176 150 256 150 256 94 114 94 115 109 129 265 256 265 z M256 355 L192 338 188 293 132 293 139 382 255 414 256 414 z" />
          <path fill="#FFFFFF" d="M255 208 L255 265 325 265 318 338 255 355 255 414 371 382 385 223 387 208 371 208 z M255 94 L255 150 392 150 396 94 z" />
        </svg>
      )
    },
    {
      name: 'CSS3',
      glow: 'rgba(33, 150, 243, 0.5)',
      icon: (
        <svg viewBox="0 0 512 512" className="tech-logo-svg">
          <path fill="#1572B6" d="M71 460 L30 0 481 0 440 460 255 512" />
          <path fill="#33A9DC" d="M256 472 L405 431 440 37 256 37" />
          <path fill="#EBEBEB" d="M256 208 L201 208 197 163 256 163 256 107 139 107 151 264 256 264 z M256 355 L192 338 188 293 132 293 139 382 255 414 256 414 z" />
          <path fill="#FFFFFF" d="M255 208 L255 264 311 264 306 338 255 355 255 414 371 382 385 223 386 208 z M255 107 L255 163 371 163 376 107 z" />
        </svg>
      )
    },
    {
      name: 'JavaScript',
      glow: 'rgba(247, 223, 30, 0.55)',
      icon: (
        <svg viewBox="0 0 512 512" className="tech-logo-svg">
          <rect width="512" height="512" rx="64" fill="#F7DF1E" />
          <path fill="#000000" d="M274.1 385.1 C284.7 402.7 301.6 416.7 326.6 416.7 C350.2 416.7 365.4 404.9 365.4 383.3 C365.4 358.7 348.8 350.4 322.2 338.9 C284.7 322.7 257.6 303.1 257.6 258.9 C257.6 219.7 287.4 190.3 331 190.3 C364.5 190.3 388.7 204.3 403.9 231.7 L367.6 255 C359.8 241.3 348.5 234.6 331.7 234.6 C315.8 234.6 304.5 244.5 304.5 258.7 C304.5 274.6 314.7 282.2 338.4 292.5 C380.2 310.4 413 328.7 413 380.6 C413 430.7 373.9 461 325.2 461 C276.5 461 247.2 430.3 234.1 402.7 L274.1 385.1 Z M120.3 387.5 C129.5 403.7 141.8 416.4 163.6 416.4 C184.2 416.4 199.1 406.8 199.1 374.5 L199.1 194 L246.3 194 L246.3 374.7 C246.3 431.9 212.4 461 162.7 461 C117.8 461 90.6 432.4 78 399.7 L120.3 387.5 Z" />
        </svg>
      )
    },
    {
      name: 'React.js',
      glow: 'rgba(97, 218, 251, 0.6)',
      icon: (
        <svg viewBox="-11.5 -10.23174 23 20.46348" className="tech-logo-svg">
          <circle cx="0" cy="0" r="2.1" fill="#61DAFB"/>
          <g stroke="#61DAFB" strokeWidth="1.15" fill="none">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      )
    },
    {
      name: 'Bootstrap 5',
      glow: 'rgba(86, 61, 124, 0.55)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          <rect width="100" height="100" rx="22" fill="#563D7C" />
          <path fill="#FFFFFF" d="M30 22 h23.5 c13.5 0 21.5 6 21.5 15.5 c0 6.5 -4 12 -10.5 14.2 c8 2.2 13 8 13 16.5 c0 11 -8.8 17.8 -23.5 17.8 H30 V22 z M42.5 32.5 v18.5 h11 c6.8 0 11 -3.8 11 -9.2 c0 -5.5 -4.2 -9.3 -11 -9.3 h-11 z M42.5 61.5 v21 h12 c7.5 0 12.5 -4 12.5 -10.5 c0 -6.5 -5 -10.5 -12.5 -10.5 h-12 z" />
        </svg>
      )
    },
    {
      name: 'REST API',
      glow: 'rgba(77, 82, 222, 0.55)',
      icon: (
        <svg viewBox="0 0 120 100" className="tech-logo-svg">
          <rect width="120" height="100" rx="22" fill="#4D52DE" />
          {/* Cloud outline with gap at top-right */}
          <path d="M 32 75 A 14 14 0 0 1 23 50 A 18 18 0 0 1 43 35 A 25 25 0 0 1 65 31" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 87 49 A 17 17 0 0 1 80 75 L 32 75" fill="none" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" />
          {/* Gear / Cogwheel at top right */}
          <g transform="translate(74, 38)">
            <circle cx="0" cy="0" r="14.5" fill="#FFFFFF" />
            <rect x="-3.5" y="-18" width="7" height="36" rx="2" fill="#FFFFFF" />
            <rect x="-3.5" y="-18" width="7" height="36" rx="2" fill="#FFFFFF" transform="rotate(60)" />
            <rect x="-3.5" y="-18" width="7" height="36" rx="2" fill="#FFFFFF" transform="rotate(120)" />
            <circle cx="0" cy="0" r="6.5" fill="#4D52DE" />
          </g>
          {/* REST API typography */}
          <text x="56" y="58" fill="#FFFFFF" fontSize="17" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" textAnchor="middle" letterSpacing="0.8">REST</text>
          <text x="56" y="77" fill="#FFFFFF" fontSize="21" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" textAnchor="middle" letterSpacing="1.2">API</text>
        </svg>
      )
    }
  ];

  const toolsStack = [
    {
      name: 'VS Code',
      glow: 'rgba(36, 166, 245, 0.65)',
      icon: (
        <img 
          src={vscodeImg} 
          alt="VS Code" 
          className="tech-logo-svg" 
          style={{ width: '76px', height: '76px', objectFit: 'contain' }} 
        />
      )
    },
    {
      name: 'Git',
      glow: 'rgba(240, 80, 50, 0.55)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          <path fill="#F05032" d="M93.8 45.3L54.7 6.2c-2.3-2.3-6-2.3-8.3 0L37.1 15.5l11.4 11.4c2.5-.8 5.3-.2 7.2 1.7 1.9 1.9 2.5 4.7 1.7 7.2l11 11c2.5-.8 5.3-.2 7.2 1.7 2.7 2.7 2.7 7.1 0 9.8-2.7 2.7-7.1 2.7-9.8 0-2-2-2.5-5-1.5-7.5L53.9 49.6v23.2c.7.4 1.4.9 1.9 1.5 2.7 2.7 2.7 7.1 0 9.8-2.7 2.7-7.1 2.7-9.8 0-2.7-2.7-2.7-7.1 0-9.8.7-.7 1.5-1.2 2.4-1.6V49.2c-.9-.4-1.7-.9-2.4-1.6-2-2-2.5-5-1.5-7.5L33.3 28.9 6.2 56c-2.3 2.3-2.3 6 0 8.3l39.1 39.1c2.3 2.3 6 2.3 8.3 0l40.2-40.2c2.3-2.3 2.3-6.1 0-8.4z"/>
        </svg>
      )
    },
    {
      name: 'GitHub',
      glow: 'rgba(255, 255, 255, 0.5)',
      icon: (
        <svg viewBox="0 0 98 96" className="tech-logo-svg">
          <path fill="#FFFFFF" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/>
        </svg>
      )
    },
    {
      name: 'Vercel',
      glow: 'rgba(255, 255, 255, 0.55)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          <rect width="100" height="100" rx="18" fill="#000000" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
          <polygon points="50,22 84,78 16,78" fill="#FFFFFF" />
        </svg>
      )
    },
    {
      name: 'npm',
      glow: 'rgba(203, 56, 55, 0.55)',
      icon: (
        <svg viewBox="0 0 150 75" className="tech-logo-svg" style={{ width: '84px', height: 'auto' }}>
          {/* Outer red shape with stem notch hanging down under 'p' */}
          <path fill="#CB3837" d="M0 0 h150 v60 h-60 v12 h-40 v-12 H0 Z" />
          {/* 'n' letter */}
          <rect x="10" y="10" width="30" height="40" fill="#FFFFFF" />
          <rect x="20" y="20" width="10" height="30" fill="#CB3837" />
          {/* 'p' letter */}
          <rect x="50" y="10" width="30" height="50" fill="#FFFFFF" />
          <rect x="60" y="20" width="10" height="15" fill="#CB3837" />
          <rect x="70" y="35" width="10" height="25" fill="#CB3837" />
          {/* 'm' letter */}
          <rect x="90" y="10" width="50" height="40" fill="#FFFFFF" />
          <rect x="100" y="20" width="10" height="30" fill="#CB3837" />
          <rect x="120" y="20" width="10" height="30" fill="#CB3837" />
        </svg>
      )
    },
    {
      name: 'GitHub Copilot',
      glow: 'rgba(255, 255, 255, 0.55)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          {/* Earphones and helmet contour in solid white */}
          <path fill="#FFFFFF" d="M18 44 C13 44 11 48 11 54 L11 64 C11 70 13 74 18 74 L22 74 C22 78 24 81 28 84 C34 89 42 91 50 91 C58 91 66 89 72 84 C76 81 78 78 78 74 L82 74 C87 74 89 70 89 64 L89 54 C89 48 87 44 82 44 L78 44 C77 27 65 14 50 14 C35 14 23 27 22 44 Z" />
          {/* Goggles mask cutout */}
          <rect x="22" y="33" width="56" height="26" rx="13" fill="#080B11" />
          {/* White eye lenses */}
          <circle cx="36" cy="46" r="9" fill="#FFFFFF" />
          <circle cx="64" cy="46" r="9" fill="#FFFFFF" />
          {/* Aviator bridge */}
          <rect x="45" y="43" width="10" height="6" rx="3" fill="#FFFFFF" />
          {/* Center nostrils */}
          <rect x="44" y="63" width="4.5" height="10" rx="2.25" fill="#080B11" />
          <rect x="51.5" y="63" width="4.5" height="10" rx="2.25" fill="#080B11" />
        </svg>
      )
    },
    {
      name: 'ChatGPT',
      glow: 'rgba(16, 163, 127, 0.65)',
      icon: (
        <img 
          src={chatgptImg} 
          alt="ChatGPT" 
          className="tech-logo-svg" 
          style={{ width: '76px', height: '76px', objectFit: 'contain' }} 
        />
      )
    },
    {
      name: 'Claude AI',
      glow: 'rgba(217, 119, 87, 0.65)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          {/* Terracotta rounded square with white 14-ray Claude starburst */}
          <rect width="100" height="100" rx="22" fill="#D97757" />
          <g transform="translate(50, 50)" fill="#FFFFFF">
            <circle cx="0" cy="0" r="7.5" fill="#FFFFFF"/>
            <path d="M-3.5 -31 C-3.5 -33.5 -1.5 -35 0 -35 C1.5 -35 3.5 -33.5 3.5 -31 L2.5 -5 L-2.5 -5 Z" />
            <path d="M-3.5 -31 C-3.5 -33.5 -1.5 -35 0 -35 C1.5 -35 3.5 -33.5 3.5 -31 L2.5 -5 L-2.5 -5 Z" transform="rotate(25.7)"/>
            <path d="M-3.5 -27 C-3.5 -29.5 -1.5 -31 0 -31 C1.5 -31 3.5 -29.5 3.5 -27 L2.5 -5 L-2.5 -5 Z" transform="rotate(51.4)"/>
            <path d="M-3.5 -32 C-3.5 -34.5 -1.5 -36 0 -36 C1.5 -36 3.5 -34.5 3.5 -32 L2.5 -5 L-2.5 -5 Z" transform="rotate(77.1)"/>
            <path d="M-3.5 -28 C-3.5 -30.5 -1.5 -32 0 -32 C1.5 -32 3.5 -30.5 3.5 -28 L2.5 -5 L-2.5 -5 Z" transform="rotate(102.8)"/>
            <path d="M-3.5 -31 C-3.5 -33.5 -1.5 -35 0 -35 C1.5 -35 3.5 -33.5 3.5 -31 L2.5 -5 L-2.5 -5 Z" transform="rotate(128.5)"/>
            <path d="M-3.5 -27 C-3.5 -29.5 -1.5 -31 0 -31 C1.5 -31 3.5 -29.5 3.5 -27 L2.5 -5 L-2.5 -5 Z" transform="rotate(154.2)"/>
            <path d="M-3.5 -32 C-3.5 -34.5 -1.5 -36 0 -36 C1.5 -36 3.5 -34.5 3.5 -32 L2.5 -5 L-2.5 -5 Z" transform="rotate(180)"/>
            <path d="M-3.5 -28 C-3.5 -30.5 -1.5 -32 0 -32 C1.5 -32 3.5 -30.5 3.5 -28 L2.5 -5 L-2.5 -5 Z" transform="rotate(205.7)"/>
            <path d="M-3.5 -31 C-3.5 -33.5 -1.5 -35 0 -35 C1.5 -35 3.5 -33.5 3.5 -31 L2.5 -5 L-2.5 -5 Z" transform="rotate(231.4)"/>
            <path d="M-3.5 -27 C-3.5 -29.5 -1.5 -31 0 -31 C1.5 -31 3.5 -29.5 3.5 -27 L2.5 -5 L-2.5 -5 Z" transform="rotate(257.1)"/>
            <path d="M-3.5 -32 C-3.5 -34.5 -1.5 -36 0 -36 C1.5 -36 3.5 -34.5 3.5 -32 L2.5 -5 L-2.5 -5 Z" transform="rotate(282.8)"/>
            <path d="M-3.5 -28 C-3.5 -30.5 -1.5 -32 0 -32 C1.5 -32 3.5 -30.5 3.5 -28 L2.5 -5 L-2.5 -5 Z" transform="rotate(308.5)"/>
            <path d="M-3.5 -30 C-3.5 -32.5 -1.5 -34 0 -34 C1.5 -34 3.5 -32.5 3.5 -30 L2.5 -5 L-2.5 -5 Z" transform="rotate(334.2)"/>
          </g>
        </svg>
      )
    },
    {
      name: 'Cursor AI',
      glow: 'rgba(255, 255, 255, 0.45)',
      icon: (
        <svg viewBox="0 0 100 100" className="tech-logo-svg">
          <defs>
            <linearGradient id="cursor-top" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#8E8E93" />
              <stop offset="100%" stopColor="#1C1C1E" />
            </linearGradient>
            <linearGradient id="cursor-right" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3A3A3C" />
              <stop offset="100%" stopColor="#000000" />
            </linearGradient>
            <linearGradient id="cursor-left" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#636366" />
              <stop offset="100%" stopColor="#1C1C1E" />
            </linearGradient>
          </defs>
          {/* Isometric 3D Cube Facets */}
          <polygon points="50,12 88,34 50,56 12,34" fill="url(#cursor-top)" />
          <polygon points="88,34 88,78 50,100 50,56" fill="url(#cursor-right)" />
          <polygon points="12,34 50,56 50,100 12,78" fill="url(#cursor-left)" />
          {/* Protruding 3D Cursor Arrow in White */}
          <polygon points="12,34 88,34 50,56" fill="#FFFFFF" />
          <polygon points="50,56 88,34 50,100" fill="#AEAEB2" />
          <polygon points="12,34 50,56 50,100" fill="#E5E5EA" />
        </svg>
      )
    },
    {
      name: 'Antigravity',
      glow: 'rgba(56, 189, 248, 0.6)',
      icon: (
        <img 
          src={antigravityImg} 
          alt="Antigravity" 
          className="tech-logo-svg" 
          style={{ width: '76px', height: '76px', objectFit: 'cover', borderRadius: '18px' }} 
        />
      )
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Tech Stack Section */}
        <div className="skills-showcase-group">
          <div className="skills-group-header">
            <h2 className="skills-showcase-title">Tech Stack</h2>
            <p className="skills-showcase-subtitle">Technologies I've been working with recently</p>
          </div>

          <div className="skills-icons-row">
            {techStack.map((tech, index) => (
              <div 
                key={index} 
                className="tech-item-wrapper" 
                title={tech.name}
                style={{ '--brand-glow': tech.glow }}
              >
                <div className="tech-icon-box">
                  {tech.icon}
                </div>
                <span className="tech-item-label">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools Section */}
        <div className="skills-showcase-group tools-group">
          <div className="skills-group-header">
            <h2 className="skills-showcase-title">Tools</h2>
            <p className="skills-showcase-subtitle">Software, deployment environments & modern AI workflows</p>
          </div>

          <div className="skills-icons-row">
            {toolsStack.map((tool, index) => (
              <div 
                key={index} 
                className="tech-item-wrapper" 
                title={tool.name}
                style={{ '--brand-glow': tool.glow }}
              >
                <div className="tech-icon-box">
                  {tool.icon}
                </div>
                <span className="tech-item-label">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
