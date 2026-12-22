const projects = [
  {
    n: '01',
    title: 'Quran Recitations',
    blurb:
      'Next.js app for reading the Quran and listening to reciters, with a search assistant that finds a surah or a verse by name.',
    tech: ['Next.js', 'React', 'JavaScript'],
    demo: 'https://quran-3-h79n-nine.vercel.app',
    code: 'https://github.com/aramai7777-bit/QURAN--3',
  },
  {
    n: '02',
    title: 'Monthly Expense Tracker',
    blurb:
      'Arabic budget app that tracks monthly income and spending, with a category pie chart, filtering and delete, and saved data between visits.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://expense-app7777.vercel.app',
    code: 'https://github.com/aramai7777-bit/expense-app7777',
  },
  {
    n: '03',
    title: 'Puzzle & 24 Game',
    blurb:
      'Four playable games in the browser: the 24 game, a quick-maths quiz, number patterns and a magic square, with the game logic written in JavaScript.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    demo: 'https://puzzle-ilearn2.vercel.app',
    code: 'https://github.com/aramai7777-bit/puzzle',
  },
  {
    n: '04',
    title: 'Catopia',
    blurb:
      'Multi-page cat-themed website built with a seven-member team, “Team sudo”: shared layout, page styling, content cards and a contact form.',
    tech: ['HTML', 'CSS', 'Team project'],
    demo: null,
    code: 'https://github.com/aramai7777-bit/catopia-main',
  },
];

const skills = [
  { label: 'Markup & styling', items: ['HTML', 'CSS', 'Responsive layout'] },
  { label: 'Programming', items: ['JavaScript'] },
  { label: 'Framework', items: ['React', 'Next.js'] },
  { label: 'Workflow', items: ['Git', 'GitHub', 'Vercel'] },
];

const otherWork = [
  {
    title: 'HTML Practice',
    blurb: '38 graded exercises in three levels, with live preview, instant checking and saved progress.',
    href: 'https://github.com/aramai7777-bit/tasks-for-html-',
  },
  {
    title: 'iLearn Landing Page',
    blurb: 'Landing page for a 20-episode Arabic HTML course, in pure HTML, CSS and JavaScript.',
    href: 'https://github.com/aramai7777-bit/web-corse',
  },
];

const marquee = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Git', 'GitHub', 'Vercel',
  'HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Git', 'GitHub', 'Vercel',
];

const contacts = [
  {
    label: 'Email',
    value: 'aramai7777@gmail.com',
    href: 'mailto:aramai7777@gmail.com',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'Phone',
    value: '01034331075',
    href: 'tel:+201034331075',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.6 3.5h2.2l1.5 3.8-1.9 1.4a11.5 11.5 0 0 0 5.4 5.4l1.4-1.9 3.8 1.5v2.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: 'aramai7777-bit',
    href: 'https://github.com/aramai7777-bit',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.88 1.52 2.32 1.08 2.88.82.09-.64.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: 'anas-mohamed',
    href: 'https://linkedin.com/in/anas-mohamed-8b5ba03b0',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.5h.05a4.2 4.2 0 0 1 3.75-2c4 0 4.75 2.5 4.75 5.75v5.75h-4v-5.1c0-1.22-.02-2.8-1.7-2.8-1.7 0-1.95 1.32-1.95 2.7v5.2h-4v-11Z" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <>
      <div className="aura" aria-hidden="true">
        <div className="grid-lines" />
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
      </div>
      <div className="progress" id="progress" aria-hidden="true" />

      <header className="nav">
        <a className="brand" href="#top" aria-label="Home">
          <span className="brand-mark">AM</span>
          <span className="brand-text">Anas Mohamed</span>
        </a>
        <nav className="nav-links" aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="btn btn-ghost btn-sm" href="./Anas-Mohamed-Abdallah-CV.pdf" download>
          CV
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <span className="pill intro">
            <span className="dot" aria-hidden="true" /> Open to front-end work
          </span>
          <h1 className="intro" style={{ '--d': '60ms' }}>
            Anas Mohamed
            <br />
            <span className="grad">Abdallah</span>
          </h1>
          <p className="role intro" style={{ '--d': '120ms' }}>
            <span className="typed" id="typed">Front-End Developer</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="lede intro" style={{ '--d': '180ms' }}>
            I build responsive web interfaces with HTML, CSS, JavaScript, React and Next.js — from a
            seven-member team website to apps with charts, saved progress and keyboard shortcuts.
          </p>
          <div className="cta intro" style={{ '--d': '240ms' }}>
            <a className="btn btn-solid" href="#work">
              See my work
            </a>
            <a className="btn btn-ghost" href="./Anas-Mohamed-Abdallah-CV.pdf" download>
              Download CV
            </a>
          </div>
          <dl className="stats intro" style={{ '--d': '300ms' }}>
            <div>
              <dt>6</dt>
              <dd>projects published</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>live demos</dd>
            </div>
            <div>
              <dt>7</dt>
              <dd>person team project</dd>
            </div>
          </dl>
        </section>

        <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {marquee.map((m, i) => (
            <span key={i}>{m}</span>
          ))}
          </div>
        </div>

        <section id="work" className="section">
          <div className="section-head reveal">
            <h2>Selected work</h2>
            <p>Four projects I keep pinned. Three of them run live in the browser.</p>
          </div>
          <div className="grid">
            {projects.map((p, i) => (
              <article className="card project reveal" key={p.title} style={{ '--d': `${i * 80}ms` }}>
                <div className="project-top">
                  <span className="num">{p.n}</span>
                  <ul className="tags">
                    {p.tech.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                <div className="links">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer">
                      Live demo <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <a href={p.code} target="_blank" rel="noreferrer">
                    Code <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="other reveal">
            <h3 className="other-title">Other work</h3>
            <ul>
              {otherWork.map((o) => (
                <li key={o.title}>
                  <a href={o.href} target="_blank" rel="noreferrer">
                    {o.title} <span aria-hidden="true">↗</span>
                  </a>
                  <span>{o.blurb}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head reveal">
            <h2>About</h2>
          </div>
          <div className="about">
            <p className="reveal">
              I am a front-end developer from Egypt and a third-year computer science student at the
              Faculty of Science, Zagazig University. I started with HTML and CSS, moved on to
              JavaScript, and now build with React and Next.js.
            </p>
            <p className="reveal" style={{ '--d': '60ms' }}>
              I like the part of the work where the interface has to hold up: a layout that survives a
              phone screen, a form that tells you what went wrong, a game that keeps score. Most of what
              I have built is public on GitHub, and I work in Git and GitHub daily, including shared
              repositories on team projects.
            </p>
            <ul className="facts reveal" style={{ '--d': '120ms' }}>
              <li>
                <span>Based in</span> Egypt
              </li>
              <li>
                <span>Studying</span> B.Sc. Computer Science, Zagazig University
              </li>
              <li>
                <span>Focus</span> Front-end interfaces and interactive web apps
              </li>
              <li>
                <span>Looking for</span> Junior front-end roles and internships
              </li>
            </ul>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="section-head reveal">
            <h2>Skills</h2>
            <p>What I actually use, not a list of everything I have read about.</p>
          </div>
          <div className="skills">
            {skills.map((s, i) => (
              <div className="skill-row reveal" key={s.label} style={{ '--d': `${i * 70}ms` }}>
                <h3>{s.label}</h3>
                <ul className="tags">
                  {s.items.map((i2) => (
                    <li key={i2}>{i2}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head reveal">
            <h2>Education</h2>
          </div>
          <div className="edu reveal">
            <div>
              <h3>B.Sc. in Computer Science</h3>
              <p>Faculty of Science, Zagazig University — Egypt</p>
            </div>
            <span className="edu-when">Third year</span>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact reveal">
            <div>
              <h2>Let’s work together</h2>
              <p>
                I am looking for a junior front-end role or an internship where I can keep building
                interfaces with React and Next.js. Email or phone is the fastest way to reach me.
              </p>
            </div>
            <div className="contact-links">
              {contacts.map((c) => (
                <a
                  className="contact-link"
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <span className="contact-icon">{c.icon}</span>
                  <span className="contact-text">
                    <span>{c.label}</span>
                    <strong>{c.value}</strong>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Anas Mohamed Abdallah</span>
        <a href="./Anas-Mohamed-Abdallah-CV.pdf" download>
          Download CV
        </a>
      </footer>
    </>
  );
}
