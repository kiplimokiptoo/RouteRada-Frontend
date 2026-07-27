import { useEffect, useState } from "react";
import api, { setAuthToken } from "./api";
import "./App.css";

function App() {
  const [routes, setRoutes] = useState([]);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("routeRadaToken"))
  );

  useEffect(() => {
    api
      .get("/routes/")
      .then((res) => setRoutes(res.data))
      .catch(() => setError("Could not load routes. Please try again later."))
      .finally(() => setLoading(false));
  }, []);

  const addRoute = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/routes/", { name, origin, destination });
      setRoutes([res.data, ...routes]);
      setName("");
      setOrigin("");
      setDestination("");
    } catch {
      setError("Could not add the route. Please try again.");
    }
  };

  const login = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login/", { username, password });
      setAuthToken(res.data.access);
      setIsLoggedIn(true);
      setPassword("");
    } catch {
      setError("Could not log in. Check your username and password.");
    }
  };

  const logout = () => {
    setAuthToken("");
    setIsLoggedIn(false);
  };

  return (
    <main className="page">
      <header className="page-header">
        <h1>Route Rada</h1>
        <p>Save and view travel routes in one place.</p>
      </header>

      <section className="auth-section">
        <h2>{isLoggedIn ? "You are logged in" : "Log in"}</h2>

        {isLoggedIn ? (
          <button type="button" className="secondary-button" onClick={logout}>
            Log out
          </button>
        ) : (
          <form className="login-form" onSubmit={login}>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
            />
            <button type="submit">Log in</button>
          </form>
        )}
      </section>

      <section className="route-form-section">
        <h2>Add a route</h2>
        {!isLoggedIn && (
          <p className="message">Log in first to add a new route.</p>
        )}
        <form className="route-form" onSubmit={addRoute}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Route name"
            required
            disabled={!isLoggedIn}
          />
          <input
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder="Origin"
            required
            disabled={!isLoggedIn}
          />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination"
            required
            disabled={!isLoggedIn}
          />
          <button type="submit" disabled={!isLoggedIn}>
            Add Route
          </button>
        </form>
      </section>

      <section className="routes-section">
        <h2>Saved routes</h2>

        {error && <p className="message error-message">{error}</p>}
        {loading && <p className="message">Loading routes...</p>}
        {!loading && routes.length === 0 && !error && (
          <p className="message">No routes have been added yet.</p>
        )}

        <ul className="route-list">
          {routes.map((route) => (
            <li key={route.id}>
              <strong>{route.name}</strong>
              <span>
                {route.origin} to {route.destination}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
