import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./Nav.css";

function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  // undefined = still checking, null = logged out, object = logged in
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    fetch("/api/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setUser(data))
      .catch(() => setUser(null));
  }, [location.pathname]);

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    setUser(null);
    navigate("/");
  }

  return (
    <nav className="app-nav" aria-label="Main">
      <Link to={user ? "/library" : "/"} className="app-nav-brand">
        ShelfSpace
      </Link>
      {user !== undefined && (
        <div className="app-nav-links">
          {user ? (
            <>
              <Link to="/library">My Library</Link>
              <Link to="/loans">Lending</Link>
              <Link to="/help">Help</Link>
              <button
                type="button"
                onClick={handleLogout}
                className="app-nav-logout"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Log in</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Nav;
