"use client";

import { useState } from "react";
import { fetchConnection } from "./client";

export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");

  const readStatus = async () => {
    const data = await fetchConnection();
    setStatus(`${data.status} (${data.database || "no database"})`);
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>Students set DATABASE_CONNECTION_STRING on Express. This checks the server connection.</p>
      <button
        type="button"
        id="wd-lab6-connection-btn"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={readStatus}
      >
        Read connection status
      </button>
      <pre>{status}</pre>
      <hr />
    </div>
  );
}
