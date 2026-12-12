import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FeatureTile from "../FeatureTile/FeatureTile";
import booksIcon from "../../assets/icons/books.svg";
import handshakeIcon from "../../assets/icons/handshake.svg";
import calendarIcon from "../../assets/icons/calendar-clock.svg";
import overdueIcon from "../../assets/icons/book-arrow-right.svg";
import "./Home.css";

const FEATURES = [
  {
    icon: booksIcon,
    title: "Catalog",
    text: "Keep every book, film and game you own in one place.",
  },
  {
    icon: handshakeIcon,
    title: "Lend",
    text: "Record who borrowed what in a few clicks.",
  },
  {
    icon: calendarIcon,
    title: "Set a return date",
    text: "Every loan gets a due date, so nothing is forgotten.",
  },
  {
    icon: overdueIcon,
    title: "Track overdue items",
    text: "See what's late at a glance and follow up.",
  },
];

function Home() {
  // undefined = still checking, null = logged out, object = logged in
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    document.title = "ShelfSpace";
    fetch("/api/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, []);

  return (
    <main className="home-page">
      <header className="home-hero">
        <h1>Welcome to ShelfSpace</h1>
        <p className="home-tagline">
          Keep track of your books, films and games, and who borrowed them.
        </p>
      </header>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading">What you can do</h2>
        <ul className="feature-tiles">
          {FEATURES.map((f) => (
            <FeatureTile
              key={f.title}
              icon={f.icon}
              title={f.title}
              text={f.text}
            />
          ))}
        </ul>
      </section>

      {user !== undefined && (
        <div className="home-actions">
          {user ? (
            <Link to="/library" className="home-button">
              Go to My Library
            </Link>
          ) : (
            <>
              <div className="home-cta">
                <p>New to ShelfSpace?</p>
                <Link to="/signup" className="home-button">
                  Sign up
                </Link>
              </div>
              <div className="home-cta">
                <p>Already have an account?</p>
                <Link to="/login" className="home-button home-button-secondary">
                  Log in
                </Link>
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}

export default Home;
