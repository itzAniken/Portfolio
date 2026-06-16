import ScrollReveal from './ScrollReveal';

const education = [
  {
    institution: 'KIET Group of Institutions, Ghaziabad',
    degree: 'B.Tech — Computer Science & Engineering (AI)',
    date: 'Oct 2023 - May 2027',
    grade: 'CGPA: 8.1 / 10',
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Machine Learning',
      'Artificial Intelligence',
      'Computer Networks',
      'Operating Systems',
      'Web Development',
    ],
  },
  {
    institution: 'Maharishi Vidya Mandir, Prayagraj',
    degree: 'CBSE — Class XII (Senior Secondary)',
    date: 'Apr 2020 - Jun 2022',
    grade: 'Percentage: 89.4%',
    coursework: null,
  },
  {
    institution: 'Maharishi Vidya Mandir, Prayagraj',
    degree: 'CBSE — Class X (Senior Secondary)',
    date: 'Apr 2018 - Jun 2020',
    grade: 'Percentage: 94.8%',
    coursework: null,
  },
];

export default function Education() {
  return (
    <section id="education" className="education section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Education</h2>
      </ScrollReveal>

      <div className="education__cards">
        {education.map((edu, i) => (
          <ScrollReveal key={i} direction="right" delay={i * 150}>
            <div className="education__card glass-card">
              <div className="education__card-accent" />
              <div className="education__card-body">
                <h3 className="education__institution">{edu.institution}</h3>
                <p className="education__degree">{edu.degree}</p>
                <span className="education__date">{edu.date}</span>
                <p className="education__grade">{edu.grade}</p>

                {edu.coursework && (
                  <div className="education__coursework">
                    <h4 className="education__coursework-title">Key Coursework</h4>
                    <div className="education__coursework-tags">
                      {edu.coursework.map((course) => (
                        <span key={course} className="education__course-tag">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
