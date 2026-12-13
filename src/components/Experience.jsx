import { experiences } from '../data/experiences';

export default function Experience() {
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
