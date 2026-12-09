
import React, { useState, useEffect } from "react";
import "./Closet.css";

const icons = ["💿", "🦋", "🎀", "💗", "🐇", "⭐"];

function shuffleCards() {
  const cards = [...icons, ...icons].map((icon, index) => ({
    id: index,
    icon: icon,
  }));

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }

  return cards;
}

export default function Closet() {
  const [cards, setCards] = useState(shuffleCards);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);

  const won = matched.length === cards.length;

  function flipCard(card) {
    if (
      flipped.length === 2 ||
      flipped.includes(card.id) ||
      matched.includes(card.id)
    ) {
      return;
    }

    setFlipped([...flipped, card.id]);

    if (flipped.length === 1) {
      setMoves((prev) => prev + 1);
    }
  }

  useEffect(() => {
    if (flipped.length !== 2) return;

    const first = cards.find((card) => card.id === flipped[0]);
    const second = cards.find((card) => card.id === flipped[1]);

    const timer = setTimeout(() => {
      if (first.icon === second.icon) {
        setMatched((prev) => [...prev, first.id, second.id]);
      }

      setFlipped([]);
    }, first.icon === second.icon ? 400 : 900);

    return () => clearTimeout(timer);
  }, [flipped, cards]);

  function restartGame() {
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <section className="memory-section" id="closet">
      <div className="memory-window">

        <div className="memory-content">

          <p className="memory-eyebrow">
            ★ WELCOME TO THE GAME ZONE ★
          </p>

          <h2>Memory Match</h2>
            
        
          <div className="memory-stats">
            <div>
              <small>MOVES</small>
              <strong>{moves}</strong>
            </div>

            <div>
              <small>MATCHES</small>
              <strong>{matched.length / 2}/6</strong>
            </div>

            <div>
              <small>LEVEL</small>
              <strong>01</strong>
            </div>
          </div>

          <div className="memory-grid">
            {cards.map((card, index) => {
              const isMatched = matched.includes(card.id);
              const isFlipped =
                flipped.includes(card.id) || isMatched;

              return (
                <button
                  type="button"
                  key={card.id}
                  className={`memory-card
                    ${isFlipped ? "is-flipped" : ""}
                    ${isMatched ? "is-matched" : ""}`}
                  onClick={() => flipCard(card)}
                  disabled={
                    isMatched ||
                    isFlipped ||
                    flipped.length === 2
                  }
                  aria-label={
                    isFlipped
                      ? `Card ${index + 1}: ${card.icon}`
                      : `Flip card ${index + 1}`
                  }
                >
                  <div className="memory-card-inner">
                    <div className="memory-card-front">
                      𐙚
                    </div>

                    <div className="memory-card-back">
                      {card.icon}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="memory-message" aria-live="polite">
            {won ? (
              <>
                <h3>YOU WON! ♡</h3>
                <p>You finished in {moves} moves!</p>
                <span>✨ 🎀 💗 🎀 ✨</span>
              </>
            ) : (
              <p>Flip two cards to find a matching pair!</p>
            )}
          </div>

          <button
            type="button"
            className="memory-restart"
            onClick={restartGame}
          >
            ↻ NEW GAME
          </button>

          <p className="memory-footer">
            ✧ enjoy playing ✧
          </p>

        </div>
      </div>
    </section>
  );
}
