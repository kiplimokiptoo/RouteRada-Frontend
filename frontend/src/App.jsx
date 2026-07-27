import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

function App() {
  const [routes, setRoutes] = useState([]);
  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <main className="page">
      <header className="page-header">
        <h1>Route Rada</h1>
        <p>Save and view travel routes in one place.</p>
      </header>

      <section className="route-form-section">
        <h2>Add a route</h2>
        <form className="route-form" onSubmit={addRoute}>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Route name"
            required
          />
          <input
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            placeholder="Origin"
            required
          />
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Destination"
            required
          />
          <button type="submit">Add Route</button>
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
