import ScrollReveal from './ScrollReveal';

const stats = [
  { value: '3+', label: 'Projects Built' },
  { value: '600+', label: 'DSA Problems' },
  { value: '8.1', label: 'CGPA' },
  { value: '2', label: 'AWS Certs' },
];

export default function About() {
  return (
    <section id="about" className="about section">
      <ScrollReveal direction="up">
        <h2 className="section__title">About Me</h2>
      </ScrollReveal>

      <div className="about__content">
        <ScrollReveal direction="left" delay={200}>
          <div className="about__bio">
            <p>
              I'm a passionate Computer Science student specializing in Artificial
              Intelligence at KIET Group of Institutions, Ghaziabad. With a strong
              foundation in full-stack web development, I love building scalable,
              user-centric applications using modern technologies like React,
              Node.js, and MongoDB.
            </p>
            <p>
              Beyond development, I'm deeply interested in AI/ML and its real-world
              applications. I'm also an avid competitive programmer with 600+ DSA
              problems solved across platforms and a 1500+ LeetCode rating. As the
              DSA Coordinator at DevUP (KIET), I lead weekly workshops and coding
              contests to help fellow students sharpen their problem-solving skills.
            </p>
            <p>
              I'm always eager to collaborate on innovative projects, contribute to
              open source, and explore emerging technologies that push the boundaries
              of what's possible on the web.
            </p>
          </div>
        </ScrollReveal>

        <div className="about__stats">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} direction="up" delay={i * 100}>
              <div className="about__stat-card glass-card">
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
