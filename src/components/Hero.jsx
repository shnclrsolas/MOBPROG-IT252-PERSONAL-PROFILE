import { Link } from 'react-router-dom';
import Badge from './Badge';

export default function Hero() {
  return (
    <section className="hero flex flex-col items-center">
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
