import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/Theme';
import { links } from '../data/navigation';
import styles from './Header.module.css';

export default function Navbar() {
  const { state, dispatch } = useContext(ThemeContext);
  return (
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
  );
}
