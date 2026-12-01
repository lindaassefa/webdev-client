"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { emptyUser, type User } from "../../../../account/AccountContext";
import * as accountClient from "../../../../account/client";
import { findUsersForCourse } from "../../../client";
import PeopleTable from "../Table";

export default function People() {
  const { cid } = useParams();
  const courseId = String(cid);
  const [people, setPeople] = useState<User[]>([]);
  const [draft, setDraft] = useState<User>(emptyUser);

  const fetchUsers = async () => {
    // on your own
    const users = await findUsersForCourse(courseId);
    setPeople(users);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  return (
    <div>
      {/* on your own */}
      <div className="mb-3 flex flex-wrap gap-2">
        <input
          value={draft.firstName}
          onChange={(e) => setDraft({ ...draft, firstName: e.target.value })}
          placeholder="First name"
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <input
          value={draft.lastName}
          onChange={(e) => setDraft({ ...draft, lastName: e.target.value })}
          placeholder="Last name"
          className="rounded border border-neutral-300 px-2 py-1"
        />
        <button
          type="button"
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
          onClick={async () => {
            const user = await accountClient.createPersonInCourse(courseId, draft);
            setPeople([...people, user]);
            setDraft(emptyUser);
          }}
        >
          Add
        </button>
      </div>
      <PeopleTable users={people} fetchUsers={fetchUsers} />
    </div>
  );
}
