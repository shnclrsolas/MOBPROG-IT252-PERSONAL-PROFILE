
import Closet from './components/Closet';
import Effects from './components/Effects';

import {
  useState,
  useEffect,
  useContext,
  useMemo,
  useCallback,
  useTransition,
  Suspense,
  lazy
} from 'react';

import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Link
} from 'react-router-dom';

import { ThemeProvider, ThemeContext } from './context/Theme';
import Badge from './components/Badge';
import Modal from './components/Modal';
import withLogger from './hoc/withLogger';
import styles from './components/Header.module.css';

const Guestbook = lazy(() => import('./components/Guestbook'));

// PROJECT DATA  
const projects = [
  {
    id: 1,
    title: "Shen's Personal Portfolio",
    category: 'Web Development',
    status: 'Ongoing',
    tech: 'React, JavaScript, Sass',
    image: 'portfolio.png',
    description: 'An interactive Y2K-inspired personal portfolio featuring a digital scrapbook, mini game, theme switching, and creative animations.',
    website: '',
    github: 'https://github.com/shnclrsolas/MOBPROG-IT252-PERSONAL-PROFILE'
  },
  {
    id: 2,
    title: 'Internet Archive',
    category: 'Web Development',
    status: 'Completed',
    tech: 'React, Bootstrap, JavaScript',
    image: 'archive.png',
    description: 'A website converted from Bootstrap HTML into a React application using reusable components.',
    website: '',
    github: ''
  },
  {
    id: 3,
    title: 'SOCIT Fest 2026 Poster',
    category: 'Publication Materials',
    status: 'Completed',
    tech: 'Graphic Design',
    image: 'socitfest.png',
    description: 'Designed a vibrant SOCIT Fest 2026 poster celebrating creativity, innovation, and school spirit.'
  },
  {
    id: 4,
    title: 'Arduino Day Philippines',
    category: 'Publication Materials',
    status: 'Completed',
    tech: 'Graphic Design',
    image: 'adph.jpg',
    description: 'A publication material designed to show the designated floors for the event.'
  },
  {
    id: 5,
    title: 'Migration at Notion',
    category: 'Graphic Design',
    status: 'Completed',
    tech: 'Graphic Design',
    image: 'notionn.png',
    description: 'A creative poster showcasing my visual design skills.'
  },
  {
    id: 6,
    title: 'JPCS-APC Facebook Cover',
    category: 'Graphic Design',
    status: 'Completed',
    tech: 'Layout Design',
    image: 'fb.jpg',
    description: 'A digital layout exploring typography, composition, and color.'
  }
];


// GALLERY DATA
const photos = [
  { id: 1, image: 'fam.jpg' },
  { id: 2, image: 'friendss.jpg' },
  { id: 3, image: 'friends.jpg' },
  { id: 4, image: 'hobby.jpg' },
  { id: 5, image: 'notion.jpg' },
  { id: 6, image: 'coco.jpg' }
];

// EXPERIENCE DATA
const experiences = [
  {
    id: 1,
    organization: 'Notion',
    roles: [
      {
        position: 'Campus Leader',
        duration: 'Present',
        current: true
      }
    ]
  },
  {
    id: 2,
    organization: 'AWS Student Builder Group - APC',
    roles: [
      {
        position: 'Marketing Assistant Head',
        duration: 'July 2026 - Present',
        current: true
      }
    ]
  },
  {
    id: 3,
    organization: 'Junior Philippine Computer Society - APC',
    roles: [
      {
        position: 'Head of Media and Creatives',
        duration: 'July 2026 - Present',
        current: true
      },
      {
        position: 'Marketing Officer',
        duration: 'September 2025 - July 2026',
        current: false
      }
    ]
  },
  {
    id: 4,
    organization: 'Asian Seed Academy of Technology Creatives Team',
    roles: [
      {
        position: 'Graphic Editor',
        duration: 'November 2024 - July 2025',
        current: false
      }
    ]
  }
];

// PROJECT CARD COMPONENT

function ProjectCard({
  title,
  category,
  status,
  tech,
  image,
  onSelect
}) {

  let label;

  if (status === 'Ongoing') {
    label = 'In Progress';
  } else {
    label = status;
  }

  return (
    <article
      className="work-card"
      style={{
        borderColor:
          category === 'Web Development'
            ? '#ed459d'
            : '#b794f6'
      }}
    >

      <div className="work-image-container">

        <img
          src={`${import.meta.env.BASE_URL}icons/${image}`}
          alt={title}
          className="work-image"
          loading="lazy"
        />

      </div>

      <div className="work-info">

        <span className="work-category">
          {category}
        </span>

        <h2>{title}</h2>

        <p className="work-tech">{tech}</p>

        <Badge>{label}</Badge>

        <button
          className="work-view"
          onClick={onSelect}
        >
          {category === 'Web Development'
            ? 'View Project ♡'
            : 'View Artwork ♡'}
        </button>

      </div>

    </article>
  );
}


const LoggedCard = withLogger(ProjectCard);

// PROJECTS PAGE

function Missions() {

  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const [pending, startTransition] = useTransition();

  const categories = [
    'All',
    'Web Development',
    'Graphic Design',
    'Publication Materials'
  ];

  const filtered = useMemo(
    () => projects.filter(
      p => filter === 'All' || p.category === filter
    ),
    [filter]
  );

  const close = useCallback(
    () => setSelected(null),
    []
  );

  return (
    <section className="works-page">

      <h1>My Works ✩</h1>

      <p className="works-intro">
        A collection of my web development projects,
        graphic designs, publication materials,
        and other creative outputs.
      </p>

      {/* CATEGORY FILTERS */}

      <div className="work-filters">

        {categories.map(category => (

          <button
            key={category}
            aria-pressed={filter === category}
            className={
              filter === category
                ? 'active-filter'
                : ''
            }
            onClick={() =>
              startTransition(
                () => setFilter(category)
              )
            }
          >
            {category}
          </button>

        ))}

      </div>

      {/* PROJECT COUNTER */}

      <p className="work-counter">
        Showing {filtered.length} of {projects.length} works
      </p>

      {pending && <p>Loading works...</p>}

      {/* PROJECT CARDS */}

      <div className="grid works-grid">

        {filtered.map(project => (

          <LoggedCard
            key={project.id}
            {...project}
            onSelect={() => setSelected(project)}
          />

        ))}

      </div>

      {/* PROJECT PREVIEW MODAL */}

      {selected && (

        <Modal
          title={selected.title}
          onClose={close}
        >

          <img
            src={`${import.meta.env.BASE_URL}icons/${selected.image}`}
            alt={selected.title}
            className="work-preview"
          />

          <div className="work-details">

            <p>
              <strong>Category:</strong>
              {' '}{selected.category}
            </p>

            <p>
              <strong>Status:</strong>
              {' '}{selected.status}
            </p>

            <p>
              <strong>Tools & Technologies:</strong>
              {' '}{selected.tech}
            </p>

            <p>{selected.description}</p>

            <div className="work-links">

              {selected.website && (

                <a
                  href={selected.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                >
                  ↗ Visit Website
                </a>

              )}

              {selected.github && (

                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-link"
                >
                  View GitHub Repository
                </a>

              )}

            </div>

          </div>

        </Modal>

      )}

    </section>
  );
}


// SCRAPBOOK PAGE

function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section>
      <h1>Digital Scrapbook ✩</h1>
      <p>Photos that I wanna share.</p>

      <div className="grid scrapbook-grid">
        {photos.map(p => (
          <button
            className="polaroid"
            key={p.id}
            onClick={() => setSelected(p)}
          >
            <img
              src={`${import.meta.env.BASE_URL}icons/${p.image}`}
              alt={p.title}
              className="scrapbook-photo"
            />

            <p className="photo-caption">
              {p.title} 
            </p>
          </button>
        ))}
      </div>

      {selected && (
        <Modal
          title={selected.title}
          onClose={() => setSelected(null)}
        >
          <img
            src={`${import.meta.env.BASE_URL}icons/${selected.image}`}
            alt={selected.title}
            className="scrapbook-preview"
          />
        </Modal>
      )}
    </section>
  );
}


// HOME PAGE
function Home() {
  return (
    <section className="hero">
      <Badge>PLAYER 01 ONLINE</Badge>

      <div className="hero-art" aria-hidden="true">
        <span>✧</span>
        <strong>⋆☆⋆</strong>
        <span>✧</span>
      </div>

      <h1>Welcome to Shen’s Portfolio!</h1>

      <Link className="gamebutton" to="/about">
        Start game ✩
      </Link>

      <p>Click button to start.</p>
    </section>
  );
}

// EXPERIENCE COMPONENT
function Experience() {
  return (
    <article className="experience-card">
      <h2>My Experiences ✩</h2>

      <p className="experience-intro">
        A collection of my leadership, creative,
        and organizational experiences.
      </p>

      <div className="experience-timeline">
        {experiences.map(exp => (
          <div className="experience-item" key={exp.id}>

            <h3 className="experience-organization">
              {exp.organization}
            </h3>

            {exp.roles.map(role => (
              <div
                className="experience-role"
                key={role.position}
              >
                <div className="experience-position">
                  <strong>{role.position}</strong>

                  {role.current && (
                    <span className="current-role">
                      ✦ Current
                    </span>
                  )}
                </div>

                <p className="experience-date">
                  {role.duration}
                </p>
              </div>
            ))}

          </div>
        ))}
      </div>
    </article>
  );
}

// ABOUT ME PAGE
function About() {
  return (
    <section className="about-page">
      <h1>About Me ✩</h1>

      <div className="grid about-grid">

        <article>
          <div className="profile-frame">
            <img
              src={`${import.meta.env.BASE_URL}icons/shen.jpg`}
              alt="Sheena Solas"
              className="profile-picture"
            />
          </div>

          <h2>Sheena Clarisse D. Solas</h2>

          <p><strong>Nickname:</strong> Shen</p>

          <p>
            <strong>Education:</strong> Asia Pacific College
          </p>

          <p>
            <strong>Course & Year:</strong> BSIT · 2nd Year
          </p>
        </article>

        <article>
          <h2>More about me</h2>

          <p>
            Hi! I'm Shen, a second-year Information
            Technology student at Asia Pacific College.
            I am interested in technology, creativity,
            marketing, and student leadership.
          </p>

          <h3>My Skills ✩</h3>

          <div className="skill-tags">
            {[
              'HTML',
              'CSS',
              'Java',
              'Python',
              'Graphic Design',
              'Image Editing',
              'Marketing',
              'Problem Solving',
              'Adaptability',
              'Leadership',
              'Teamwork',
              'Resourcefulness',
              'Creative Communication'
            ].map(skill => (
              <span className="skill-tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>

          <h3>My Hobbies and Interest ✩</h3>

          <p>My hobbies and interest are gaming, graphic design, cooking, baking, watching movies or series, and listening to music.</p>

        </article>

      </div>

      <Experience />

    </section>
  );
}

// CREDITS PAGE
function Credits() {
  return (
    <section>
      <h1>Portfolio Credits ✧</h1>

      <p>
        Original interface and inspired by early
        2000s fashion games and websites. No official game assets used
        in the original design.
      </p>

      <p>
        AI assistance: ChatGPT — https://chatgpt.com/share/6b199d0a-4964-83ec-8e4a-bd6cda54a4ff
      </p>

      <p>
        <a href="https://react.dev/">React documentation</a>
        {' · '}
        <a href="https://vite.dev/">Vite</a>
        {' · '}
        <a href="https://sass-lang.com/">Sass</a>
        {' · '}
        <a href="https://reactrouter.com/">React Router</a>
      </p>

      <p>
        Course reference: Week 5 Day 02 React Website
        project, APC Class Notebook.
      </p>

    </section>
  );
}

// NAVIGATION LINKS AND CUSTOM ICONS
const links = [
  ['/', 'Home', 'home.png'],
  ['/about', 'About Me', 'about.png'],
  ['/my-works', 'My Works', 'projects.png'],
  ['/gallery', 'Scrapbook', 'scrapbook.png'],
  ['/closet', 'Mini Game', 'mini.png'],
  ['/guestbook', 'Send Message', 'letters.png'],
  ['/credits', 'Credits', 'credits.png']
];

// MAIN WEBSITE LAYOUT
function World() {
  const { state, dispatch } = useContext(ThemeContext);

  useEffect(() => {
    document.title = 'Sheena Solas | Portfolio';
  }, []);

  return (
    <div className={state.dark ? 'world dark' : 'world'}>

      <Effects />

      <header>

        <div className="topline">
          SHEN'S PERSONAL PORTFOLIO

          <button
            onClick={() => dispatch({ type: 'toggle' })}
          >
            {state.dark ? '☀ Light Mode' : '☾ Dark Mode'}
          </button>
        </div>

        <div className={styles.brand}>
          Shen’s Portfolio ˖Ი𐑼⋆ ࣪ ˖
        </div>

        <nav
          aria-label="Main navigation"
          className={styles.nav}
        >
          {links.map(([path, label, icon]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
            >
              <img
                src={`${import.meta.env.BASE_URL}icons/${icon}`}
                alt=""
                className={styles.navIcon}
              />

              {label}
            </NavLink>
          ))}
        </nav>

      </header>

      <main className="window">

        <div className="windowbar">
          ♡ SHEN'S PORTFOLIO
          <span aria-hidden="true">— □ ×</span>
        </div>

        <Suspense fallback={<p>Loading... ♡</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/my-works" element={<Missions />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/closet" element={<Closet />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </Suspense>

      </main>

      <footer>
        ★ SCDS PORTFOLIO • 2026 ★
      </footer>

    </div>
  );
}

// ROOT COMPONENT
export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <World />
      </HashRouter>
    </ThemeProvider>
  );
}
