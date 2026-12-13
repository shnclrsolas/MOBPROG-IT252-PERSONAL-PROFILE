import Badge from './Badge';

export default function ProjectCard({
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
