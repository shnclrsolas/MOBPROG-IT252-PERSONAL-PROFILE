import { Link } from 'react-router-dom';
import Badge from './Badge';

export default function Hero() {
  return (
    <section className="hero flex flex-col items-center text-center px-4 md:px-8">

      <Badge>PLAYER 01 ONLINE</Badge>

      <div className="hero-art" aria-hidden="true">
        <span>✧</span>
        <strong>⋆☆⋆</strong>
        <span>✧</span>
      </div>

      <h1>Welcome to Shen’s Portfolio!</h1>

      <div className="hero-intro flex flex-col items-center gap-2">

        <h2 className="text-xl md:text-3xl font-bold">
          Hi! I'm Sheena Clarisse Solas ♡
        </h2>

        <p className="hero-role">
          IT Student | Aspiring Developer | Creative Designer
        </p>

        <p className="max-w-xl leading-relaxed">
          Combining technology and creativity to build
          meaningful digital experiences.
        </p>

      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-4">

        <Link className="gamebutton" to="/about">
          Start Game ✩
        </Link>

        <Link className="gamebutton" to="/my-works">
          View My Works ♡
        </Link>

      </div>

      <p>Welcome to my little corner of the internet!</p>

    </section>
  );
}
