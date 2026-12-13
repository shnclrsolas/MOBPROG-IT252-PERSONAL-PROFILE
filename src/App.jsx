import { useEffect, useContext, Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/Theme';
import Closet from './components/Closet';
import Effects from './components/Effects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Credits from './components/Credits';
import Footer from './components/Footer';
const Guestbook = lazy(() => import('./components/Guestbook'));

function World() {
  const { state } = useContext(ThemeContext);

  useEffect(() => {
    document.title = 'Sheena Solas | Portfolio';
  }, []);

  return (
    <div className={state.dark ? 'world dark' : 'world'}>

      <Effects />

      <Navbar />

      <main className="window">

        <div className="windowbar">
          ♡ SHEN'S PORTFOLIO
          <span aria-hidden="true">— □ ×</span>
        </div>

        <Suspense fallback={<p>Loading... ♡</p>}>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/my-works" element={<Projects />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/closet" element={<Closet />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </Suspense>

      </main>

      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <World />
      </HashRouter>
    </ThemeProvider>
  );
}

