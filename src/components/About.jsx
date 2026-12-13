import Experience from './Experience';
import { skills } from '../data/skills';

export default function About() {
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
            {skills.map(({ id, name }) => (
              <span className="skill-tag" key={id}>
                {name}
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
