import ScrollReveal from './ScrollReveal';

const contactInfo = [
  {
    label: 'Email',
    value: 'anuragdwivedi@zohomail.in',
    href: 'mailto:anuragdwivedi@zohomail.in',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '+91 9335809251',
    href: 'tel:+919335809251',
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'Delhi, India',
    href: null,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

const socials = [
  {
    label: 'GitHub',
    href: 'https://github.com/itzAniken',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/anurag-dwivedi-aa2307217/',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/aniken/',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.35 5.35 0 00-.125.513 5.527 5.527 0 00.062 2.362 5.083 5.083 0 00.349 1.017 5.159 5.159 0 001.579 2.015l5.028 4.46a1.381 1.381 0 001.915-.166 1.381 1.381 0 00-.165-1.914l-5.026-4.46a2.425 2.425 0 01-.743-.949 2.457 2.457 0 01-.163-.478 2.537 2.537 0 01.142-1.498 2.442 2.442 0 01.555-.968l3.855-4.127 5.406-5.788A1.381 1.381 0 0013.483 0zM19.032 13.636h-7.553a1.38 1.38 0 100 2.762h7.553a1.38 1.38 0 100-2.762z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    href: 'mailto:anuragdwivedi@zohomail.in',
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact section">
      <ScrollReveal direction="up">
        <h2 className="section__title">Get In Touch</h2>
        <p className="contact__subtitle">
          I'm always open to discussing new projects and opportunities
        </p>
      </ScrollReveal>

      <div className="contact__grid">
        {contactInfo.map((info, i) => (
          <ScrollReveal key={info.label} direction="up" delay={i * 100}>
            <div className="contact__card glass-card">
              <div className="contact__card-icon">{info.icon}</div>
              <h3 className="contact__card-label">{info.label}</h3>
              {info.href ? (
                <a href={info.href} className="contact__card-value">
                  {info.value}
                </a>
              ) : (
                <p className="contact__card-value">{info.value}</p>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal direction="up" delay={300}>
        <div className="contact__socials">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="contact__social-link"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal direction="up" delay={400}>
        <p className="contact__cta">
          Let's build something amazing together!
        </p>
      </ScrollReveal>
    </section>
  );
}
