"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  // on your own
  const [moduleItem, setModuleItem] = useState({
    id: "M1",
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
    course: "CS5610",
  });

  return (
    <div id="wd-working-with-objects">
      <h3>Working With Objects</h3>
      <h4>Retrieving Objects</h4>
      <a
        id="wd-retrieve-assignments"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={ASSIGNMENT_API_URL}
      >
        Get Assignment
      </a>
      <h4>Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" href={`${ASSIGNMENT_API_URL}/title`}>
        Get Title
      </a>
      <h4>Modifying Properties</h4>
      <input
        id="wd-assignment-title"
        className="me-2 rounded border border-neutral-300 px-2 py-1"
        value={assignment.title}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <a
        id="wd-update-assignment-title"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}
      >
        Update Title
      </a>
      {/* on your own */}
      <div className="mt-2">
        <input
          id="wd-assignment-score"
          type="number"
          className="me-2 w-24 rounded border border-neutral-300 px-2 py-1"
          value={assignment.score}
          onChange={(e) =>
            setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })
          }
        />
        <a
          id="wd-update-assignment-score"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}
        >
          Update Score
        </a>
      </div>
      <div className="mt-2">
        <input
          id="wd-assignment-completed"
          type="checkbox"
          checked={assignment.completed}
          onChange={(e) =>
            setAssignment({ ...assignment, completed: e.target.checked })
          }
        />{" "}
        <a
          id="wd-update-assignment-completed"
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}
        >
          Update Completed
        </a>
      </div>
      <h4>Module (On Your Own)</h4>
      <a id="wd-retrieve-module" className="me-2" href={MODULE_API_URL}>
        Get Module
      </a>
      <a id="wd-retrieve-module-name" href={`${MODULE_API_URL}/name`}>
        Get Module Name
      </a>
      <div className="mt-2">
        <input
          id="wd-module-name"
          className="me-2 rounded border border-neutral-300 px-2 py-1"
          value={moduleItem.name}
          onChange={(e) => setModuleItem({ ...moduleItem, name: e.target.value })}
        />
        <a
          id="wd-update-module-name"
          href={`${MODULE_API_URL}/name/${moduleItem.name}`}
        >
          Update Module Name
        </a>
      </div>
      <div className="mt-2">
        <input
          id="wd-module-description"
          className="me-2 rounded border border-neutral-300 px-2 py-1"
          value={moduleItem.description}
          onChange={(e) =>
            setModuleItem({ ...moduleItem, description: e.target.value })
          }
        />
        <a
          id="wd-update-module-description"
          href={`${MODULE_API_URL}/description/${moduleItem.description}`}
        >
          Update Module Description
        </a>
      </div>
      <hr />
    </div>
  );
}
