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

export default function Home() {
  return (
    <>
      <div className="glow glow-a" aria-hidden="true" />
      <div className="glow glow-b" aria-hidden="true" />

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
        <a className="btn btn-ghost btn-sm" href="/Anas-Mohamed-Abdallah-CV.pdf" download>
          CV
        </a>
      </header>

      <main id="top">
        <section className="hero">
          <span className="pill">
            <span className="dot" aria-hidden="true" /> Open to front-end work
          </span>
          <h1>
            Anas Mohamed
            <br />
            <span className="grad">Abdallah</span>
          </h1>
          <p className="role">Front-End Developer · Computer Science student</p>
          <p className="lede">
            I build responsive web interfaces with HTML, CSS, JavaScript, React and Next.js — from a
            seven-member team website to apps with charts, saved progress and keyboard shortcuts.
          </p>
          <div className="cta">
            <a className="btn btn-solid" href="#work">
              See my work
            </a>
            <a className="btn btn-ghost" href="/Anas-Mohamed-Abdallah-CV.pdf" download>
              Download CV
            </a>
          </div>
          <dl className="stats">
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

        <section id="work" className="section">
          <div className="section-head">
            <h2>Selected work</h2>
            <p>Four projects I keep pinned. Three of them run live in the browser.</p>
          </div>
          <div className="grid">
            {projects.map((p) => (
              <article className="card project" key={p.title}>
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

          <div className="other">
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
          <div className="section-head">
            <h2>About</h2>
          </div>
          <div className="about">
            <p>
              I am a front-end developer from Egypt and a third-year computer science student at the
              Faculty of Science, Zagazig University. I started with HTML and CSS, moved on to
              JavaScript, and now build with React and Next.js.
            </p>
            <p>
              I like the part of the work where the interface has to hold up: a layout that survives a
              phone screen, a form that tells you what went wrong, a game that keeps score. Most of what
              I have built is public on GitHub, and I work in Git and GitHub daily, including shared
              repositories on team projects.
            </p>
            <ul className="facts">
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
          <div className="section-head">
            <h2>Skills</h2>
            <p>What I actually use, not a list of everything I have read about.</p>
          </div>
          <div className="skills">
            {skills.map((s) => (
              <div className="skill-row" key={s.label}>
                <h3>{s.label}</h3>
                <ul className="tags">
                  {s.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Education</h2>
          </div>
          <div className="edu">
            <div>
              <h3>B.Sc. in Computer Science</h3>
              <p>Faculty of Science, Zagazig University — Egypt</p>
            </div>
            <span className="edu-when">Third year</span>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="contact">
            <div>
              <h2>Let’s work together</h2>
              <p>
                I am looking for a junior front-end role or an internship where I can keep building
                interfaces with React and Next.js. The fastest way to reach me is email.
              </p>
            </div>
            <div className="contact-links">
              <a className="contact-link" href="mailto:aramai7777@gmail.com">
                <span>Email</span>
                aramai7777@gmail.com
              </a>
              <a
                className="contact-link"
                href="https://github.com/aramai7777-bit"
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub</span>
                aramai7777-bit
              </a>
              <a
                className="contact-link"
                href="https://linkedin.com/in/anas-mohamed-8b5ba03b0"
                target="_blank"
                rel="noreferrer"
              >
                <span>LinkedIn</span>
                anas-mohamed
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Anas Mohamed Abdallah</span>
        <a href="/Anas-Mohamed-Abdallah-CV.pdf" download>
          Download CV
        </a>
      </footer>
    </>
  );
}
