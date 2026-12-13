import { useState } from 'react';
import Modal from './Modal';
import { photos } from '../data/photos';

export default function Gallery() {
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
