"use client";

import { useState } from "react";

export default function Calculator() {
  const [a, setA] = useState("10");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");

  const calculate = async () => {
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`,
    );
    const data = await response.json();
    if (!response.ok) {
      setError(data.error ?? "Invalid operation");
      setOutput("");
      return;
    }
    const sign =
      operation === "add"
        ? "+"
        : operation === "subtract"
          ? "-"
          : operation === "multiply"
            ? "×"
            : "÷";
    setError("");
    setOutput(`${data.a} ${sign} ${data.b} = ${data.result}`);
  };

  return (
    <div id="wd-next-calculator">
      <h3>Calculator (Next.js Web API)</h3>
      <label>
        A:{" "}
        <input
          id="wd-next-calc-a"
          className="me-2 w-20 rounded border border-neutral-300 px-2 py-1"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
      </label>
      <label>
        B:{" "}
        <input
          id="wd-next-calc-b"
          className="me-2 w-20 rounded border border-neutral-300 px-2 py-1"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
      </label>
      <label>
        Operation:{" "}
        <select
          id="wd-next-calc-operation"
          className="rounded border border-neutral-300 px-2 py-1"
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </label>
      <button
        type="button"
        id="wd-next-calc-btn"
        className="ms-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={calculate}
      >
        Calculate
      </button>
      <input
        id="wd-next-calc-output"
        className="mt-2 block w-full max-w-sm rounded border border-neutral-300 px-2 py-1"
        readOnly
        value={error || output}
      />
      <hr />
    </div>
  );
}
