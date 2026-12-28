import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/memberships";
function App() {
  const [items, setItems] = useState<domain.Plan[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/cancel", "PATCH", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Orbit</small>
        <h1>Memberships</h1>
        <p>
          Review monthly plans and schedule cancellations at the end of a
          billing period.
        </p>
      </header>
      <strong>
        Renewing plans · monthly value $
        {(domain.activeRevenue(items) / 100).toFixed(2)}
      </strong>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>
              {item.customer} · {item.status}
            </strong>
            <p>
              ${item.monthly_cents / 100}/month · Through {item.period_end}
            </p>
          </div>
          <button
            disabled={busy || item.cancelling}
            onClick={() => save(item.id)}
          >
            Cancel at period end
          </button>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
