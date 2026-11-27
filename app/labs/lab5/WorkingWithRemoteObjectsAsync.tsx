"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsync() {
  const [assignment, setAssignment] = useState({
    title: "",
    description: "",
    due: "",
    completed: false,
    score: 0,
  });
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchAssignment();
  }, []);

  return (
    <div id="wd-objects-async">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      <input
        id="wd-async-assignment-title"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <input
        type="checkbox"
        checked={assignment.completed}
        readOnly
        id="wd-async-assignment-completed"
      />{" "}
      Completed
      <button
        type="button"
        id="wd-async-update-title"
        className="ms-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={updateTitle}
      >
        Update Title
      </button>
      <pre>{JSON.stringify(assignment, null, 2)}</pre>
      <hr />
    </div>
  );
}
