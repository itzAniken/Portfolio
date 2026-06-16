import ScrollReveal from './ScrollReveal';

const experiences = [
  {
    role: 'DSA Coordinator',
    organization: 'DevUP (KIET)',
    date: 'Nov 2024 - Present',
    description: [
      'Led weekly DSA workshops and coding contests for 100+ students',
      'Achieved 1500+ LeetCode rating and 2-star CodeChef ranking through consistent practice',
      'Mentored peers on competitive programming strategies, data structures, and algorithms',
      'Organized hackathons and collaborative coding sessions to foster a culture of problem-solving',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Experience</h2>
      </ScrollReveal>

      <div className="experience__timeline">
        {experiences.map((exp, i) => (
          <ScrollReveal key={i} direction="left" delay={i * 150}>
            <div className="experience__item">
              <div className="experience__dot" />
              <div className="experience__content glass-card">
                <h3 className="experience__role">{exp.role}</h3>
                <p className="experience__org">{exp.organization}</p>
                <span className="experience__date">{exp.date}</span>
                <ul className="experience__desc">
                  {exp.description.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
