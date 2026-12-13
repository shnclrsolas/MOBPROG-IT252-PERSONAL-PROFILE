import { useState, useMemo, useCallback, useTransition } from 'react';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import Modal from './Modal';
import withLogger from '../hoc/withLogger';
import GithubRepos from './GithubRepos';

const LoggedCard = withLogger(ProjectCard);

// PROJECTS PAGE

export default function Projects() {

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

      <div className="work-filters flex flex-wrap">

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
       <GithubRepos />
    </section>
  );
}
