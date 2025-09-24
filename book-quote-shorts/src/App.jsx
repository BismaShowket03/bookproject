import React, { useState, useRef, useEffect, useMemo } from "react";
import "./App.css";

// Example book-related images (unsplash, can be replaced with your own)
const cardImages = [
  // Updated to a darker, more neutral book/reading image
  "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=600&q=80", // dark book background
  "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80",
];

const useQuotes = () =>
  useMemo(
    () => [
      {
        text: "It is our choices, Harry, that show what we truly are, far more than our abilities.",
        author: "J.K. Rowling",
        book: "Harry Potter and the Chamber of Secrets",
      },
      {
        text: "To the well-organized mind, death is but the next great adventure.",
        author: "J.K. Rowling",
        book: "Harry Potter and the Sorcerer's Stone",
      },
      {
        text: "There is some good in this world, and it’s worth fighting for.",
        author: "J.R.R. Tolkien",
        book: "The Two Towers",
      },
      {
        text: "It does not do to dwell on dreams and forget to live.",
        author: "J.K. Rowling",
        book: "Harry Potter and the Sorcerer's Stone",
      },
    ],
    []
  );

function App() {
  const quotes = useQuotes();
  const [current, setCurrent] = useState(0);
  const [liked, setLiked] = useState(() => Array(quotes.length).fill(false));
  const [fade, setFade] = useState(true);
  const autoPlayRef = useRef();

  useEffect(() => {
    setFade(false);
    const timeout = setTimeout(() => setFade(true), 50);
    return () => clearTimeout(timeout);
  }, [current]);

  useEffect(() => {
    autoPlayRef.current = nextQuote;
  });
  useEffect(() => {
    const play = () => autoPlayRef.current();
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, []);

  function nextQuote() {
    setCurrent((prev) => (prev + 1) % quotes.length);
  }
  function prevQuote() {
    setCurrent((prev) => (prev - 1 + quotes.length) % quotes.length);
  }
  function toggleLike() {
    setLiked((prev) => {
      const updated = [...prev];
      updated[current] = !updated[current];
      return updated;
    });
  }
  function shareQuote() {
    const quote = quotes[current];
    const shareText = `"${quote.text}" — ${quote.author}, ${quote.book}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      alert("Quote copied to clipboard!");
    } else {
      alert("Clipboard not supported");
    }
  }

  useEffect(() => {
    const id = "inter-font";
    if (!document.getElementById(id)) {
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  // Card image for current quote
  const cardImage = cardImages[current % cardImages.length];

  return (
    <div className="quote-app">
      <div className={`modern-quote-card ${fade ? "fade-in" : "fade-out"}`}>
        {/* Card background image and overlay */}
        <div
          className="card-bg-img"
          style={{ backgroundImage: `url('${cardImage}')` }}
        />
        <div className="card-bg-overlay" />
        {/* Status and menu */}
        <div className="card-top-bar">
          <span className="card-status">
            <span className="status-dot" /> Quote
          </span>
          <span className="card-menu">⋮</span>
        </div>
        {/* Main content */}
        <div className="card-content">
          <div className="quote-text">“{quotes[current].text}”</div>
          <div className="quote-meta">
            <span className="quote-author">{quotes[current].author}</span>
            <span className="quote-book">{quotes[current].book}</span>
          </div>
        </div>
        {/* Bottom stats/actions */}
        <div className="card-bottom-bar">
          <div className="card-actions">
            <button
              className={`like-btn${liked[current] ? " liked" : ""}`}
              onClick={toggleLike}
              title="Like"
            >
              {liked[current] ? "♥" : "♡"}
            </button>
            <button className="share-btn" onClick={shareQuote} title="Share">
              ↗
            </button>
          </div>
          <div className="card-pagination">
            {current + 1} / {quotes.length}
          </div>
        </div>
      </div>
      {/* Navigation */}
      <div className="quote-nav">
        <button onClick={prevQuote}>&lt; Prev</button>
        <button onClick={nextQuote}>Next &gt;</button>
      </div>
    </div>
  );
}

export default App;
