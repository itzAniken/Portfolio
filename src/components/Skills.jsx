import ScrollReveal from './ScrollReveal';

const skillCategories = [
  {
    title: 'Programming',
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
    skills: ['Python', 'C++', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks',
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    ),
    skills: ['React.js', 'Node.js', 'Express.js', 'Tailwind CSS'],
  },
  {
    title: 'Databases',
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    ),
    skills: ['PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Cloud & DevOps',
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
      </svg>
    ),
    skills: ['AWS', 'Vercel', 'Firebase', 'Git/GitHub', 'Postman'],
  },
  {
    title: 'Concepts',
    icon: (
      <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
    skills: ['REST API', 'JWT Auth', 'OOP', 'DSA'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Technical Skills</h2>
      </ScrollReveal>

      <div className="skills__grid">
        {skillCategories.map((category, i) => (
          <ScrollReveal key={category.title} direction="up" delay={i * 100}>
            <div className="skills__card glass-card">
              <div className="skills__card-icon">{category.icon}</div>
              <h3 className="skills__card-title">{category.title}</h3>
              <div className="skills__tags">
                {category.skills.map((skill) => (
                  <span key={skill} className="skills__tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
