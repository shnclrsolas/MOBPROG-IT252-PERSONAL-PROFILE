
import { useEffect, useState, useRef } from 'react';

export default function Effects() {

  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [music, setMusic] = useState(false);

  const audio = useRef(null);

  // LOADING SCREEN

  useEffect(() => {

    let percentage = 0;

    const interval = setInterval(() => {

      percentage += 2;

      setProgress(percentage);

      if (percentage >= 100) {
        clearInterval(interval);
      }

    }, 40);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };

  }, []);

  // SPARKLE CURSOR

  useEffect(() => {

    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) return;

    let last = 0;

    const move = e => {

      if (
        e.pointerType === 'touch' ||
        Date.now() - last < 85
      ) return;

      last = Date.now();

      const s = document.createElement('span');

      s.className = 'cursor-star';
      s.textContent = '✦';

      s.style.left = e.clientX + 'px';
      s.style.top = e.clientY + 'px';

      document.body.append(s);

      setTimeout(() => s.remove(), 650);
    };

    window.addEventListener('pointermove', move);

    return () =>
      window.removeEventListener('pointermove', move);

  }, []);

  // AUDIO CLEANUP

  useEffect(() => () => {
    audio.current?.close();
  }, []);

  // PLAY JINGLE

  async function toggle() {

    if (music) {
      await audio.current?.close();
      audio.current = null;
      setMusic(false);
      return;
    }

    try {

      const a = new AudioContext();

      audio.current = a;

      await a.resume();

      const notes = [
        523, 659, 784, 659,
        587, 698, 880, 698
      ];

      const start = a.currentTime;

      for (let i = 0; i < notes.length; i++) {

        const o = a.createOscillator();
        const g = a.createGain();

        o.type = 'sine';
        o.frequency.value = notes[i];

        g.gain.setValueAtTime(
          0,
          start + i * .22
        );

        g.gain.linearRampToValueAtTime(
          .055,
          start + i * .22 + .025
        );

        g.gain.exponentialRampToValueAtTime(
          .001,
          start + i * .22 + .21
        );

        o.connect(g);
        g.connect(a.destination);

        o.start(start + i * .22);
        o.stop(start + i * .22 + .22);
      }

      setMusic(true);

      setTimeout(() => {

        if (audio.current === a) {

          a.close();
          audio.current = null;
          setMusic(false);

        }

      }, 1900);

    } catch {

      setMusic(false);

    }
  }

  return (
    <>

      <button
        className="sound"
        onClick={toggle}
        aria-pressed={music}
      >
        {music ? '■ Stop jingle' : '♫ Play jingle'}
      </button>

      {loading && (

        <div className="startup-screen">

          <div className="startup-decoration">
            ✧ ˚. ⋆ ♡ ⋆ .˚ ✧
          </div>

          <div className="startup-window">

            <div className="startup-titlebar">

              <span>SHEN'S PORTFOLIO</span>

              <span aria-hidden="true">— □ ×</span>

            </div>

            <div className="startup-content">

              <div className="startup-icon">
                💿
              </div>

              <h1>SHEN'S PORTFOLIO</h1>

              <p className="startup-subtitle">
                INITIALIZING YOUR EXPERIENCE...
              </p>

              <div
                className="startup-track"
                role="progressbar"
                aria-label="Portfolio startup"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >

                <div
                  className="startup-fill"
                  style={{ width: `${progress}%` }}
                />

              </div>

              <div className="startup-progress">

                <span>
                  {progress === 100
                    ? 'READY!'
                    : 'LOADING ASSETS...'}
                </span>

                <strong>{progress}%</strong>

              </div>

              <p className="startup-message">
                Please wait! 
              </p>

            </div>

          </div>

          <p className="startup-copyright">
            ★ SCDS PORTFOLIO • 2026 ★
          </p>

        </div>

      )}

    </>
  );
}
