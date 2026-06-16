import ScrollReveal from './ScrollReveal';

const projects = [
  {
    title: 'ZeroNet',
    emoji: '🌍',
    date: 'Sep 2025 - Present',
    featured: true,
    description: [
      'Blockchain + ML platform for carbon emission and absorption metrics tracking',
      'Carbon credit trading system with real-time dashboards and analytics',
      'Scalable full-stack architecture with intelligent data processing pipelines',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Blockchain', 'ML'],
    github: 'https://github.com/itzAniken/zeroNet',
    live: 'https://zero-net-theta.vercel.app/',
  },
  {
    title: 'Echo',
    emoji: '💬',
    date: 'Nov 2025 - Feb 2026',
    featured: false,
    description: [
      'Real-time chat application with Socket.io for instant messaging',
      'Secure JWT authentication and Cloudinary integration for media sharing',
      'Responsive full-stack design with seamless user experience',
    ],
    tech: ['React', 'MongoDB', 'Cloudinary', 'Express.js', 'Node.js', 'Socket.io', 'JWT'],
    github: 'https://github.com/itzAniken/realtimeChatApp',
    live: 'https://realtimechatapp-e59q.onrender.com/login',
  },
  {
    title: 'RestNest',
    emoji: '🏨',
    date: 'July 2025 - Sept 2025',
    featured: false,
    description: [
      'Comprehensive hotel management and booking platform',
      'JWT-based authentication for secure user sessions',
      'Optimized REST APIs for high-performance backend operations',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Cloudinary'],
    github: 'https://github.com/itzAniken/hotel-management-website',
    live: 'https://hotel-management-website-8jg9.vercel.app/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Featured Projects</h2>
      </ScrollReveal>

      <div className="projects__grid">
        {projects.map((project, i) => (
          <ScrollReveal key={project.title} direction="up" delay={i * 150}>
            <article className="projects__card glass-card">
              <div className="projects__card-header">
                <span className="projects__card-emoji">{project.emoji}</span>
                <div>
                  <h3 className="projects__card-title">
                    {project.title}
                    {project.featured && (
                      <span className="projects__badge">Featured</span>
                    )}
                  </h3>
                  <span className="projects__card-date">{project.date}</span>
                </div>
              </div>

              <ul className="projects__card-desc">
                {project.description.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="projects__card-tech">
                {project.tech.map((t) => (
                  <span key={t} className="projects__tech-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="projects__card-links">
                <a
                  href={project.github}
                  className="projects__link"
                  aria-label={`${project.title} GitHub`}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>Code</span>
                </a>
                <a
                  href={project.live}
                  className="projects__link"
                  aria-label={`${project.title} Live Demo`}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span>Live</span>
                </a>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
