import ScrollReveal from './ScrollReveal';

const achievements = [
  {
    emoji: '📜',
    title: 'Patent Published',
    detail:
      'Application No. 202511007796 A — Filed 30 January 2025, Published 14 February 2025',
  },
  {
    emoji: '🏆',
    title: 'Runner-up at InnoTech',
    detail:
      'Secured runner-up position at InnoTech (2025-2026), the annual college tech fest',
  },
  {
    emoji: '💻',
    title: '600+ DSA Problems Solved',
    detail:
      'Consistent problem-solving across LeetCode, CodeChef, and other competitive programming platforms',
  },
  {
    emoji: '⭐',
    title: '2-Star CodeChef',
    detail:
      'Achieved 2-star rating on CodeChef through competitive programming contests',
  },
];

const certifications = [
  {
    emoji: '☁️',
    title: 'AWS Certified AI Practitioner',
    detail: 'Amazon Web Services — April 2026',
  },
  {
    emoji: '☁️',
    title: 'AWS Certified Cloud Practitioner',
    detail: 'Amazon Web Services — November 2025',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Achievements &amp; Certifications</h2>
      </ScrollReveal>

      <div className="achievements__grid">
        <div className="achievements__column">
          <ScrollReveal direction="left">
            <h3 className="achievements__subtitle">Achievements</h3>
          </ScrollReveal>
          {achievements.map((item, i) => (
            <ScrollReveal key={i} direction="left" delay={i * 100}>
              <div className="achievements__card glass-card">
                <span className="achievements__emoji">{item.emoji}</span>
                <div className="achievements__info">
                  <h4 className="achievements__title">{item.title}</h4>
                  <p className="achievements__detail">{item.detail}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="achievements__column">
          <ScrollReveal direction="right">
            <h3 className="achievements__subtitle">Certifications</h3>
          </ScrollReveal>
          {certifications.map((item, i) => (
            <ScrollReveal key={i} direction="right" delay={i * 100}>
              <div className="achievements__card glass-card">
                <span className="achievements__emoji">{item.emoji}</span>
                <div className="achievements__info">
                  <h4 className="achievements__title">{item.title}</h4>
                  <p className="achievements__detail">{item.detail}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
