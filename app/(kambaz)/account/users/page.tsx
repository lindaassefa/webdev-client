"use client";

import { useEffect, useState } from "react";
import PeopleTable from "../../courses/[cid]/people/Table";
import { type User } from "../AccountContext";
import * as client from "../client";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");

  const fetchUsers = async () => {
    const people = await client.findAllUsers();
    setUsers(people);
  };
  const filterUsersByRole = async (nextRole: string) => {
    setRole(nextRole);
    if (nextRole) {
      setUsers(await client.findUsersByRole(nextRole));
    } else {
      fetchUsers();
    }
  };
  const filterUsersByName = async (nextName: string) => {
    setName(nextName);
    if (nextName) {
      setUsers(await client.findUsersByPartialName(nextName));
    } else {
      fetchUsers();
    }
  };
  const addUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      email: `email${users.length + 1}@neu.edu`,
      section: "S101",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchUsers();
  }, []);

  return (
    <div>
      <h3>
        Users{" "}
        <button
          type="button"
          id="wd-add-user-btn"
          className="rounded bg-green-600 px-2 py-1 text-sm text-white"
          onClick={() => void addUser()}
        >
          + Users
        </button>
      </h3>
      <input
        className="wd-filter-by-name me-2 mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1"
        placeholder="Search people"
        value={name}
        onChange={(e) => void filterUsersByName(e.target.value)}
      />
      <select
        value={role}
        onChange={(e) => void filterUsersByRole(e.target.value)}
        className="wd-select-role mb-2 w-1/4 rounded border border-neutral-300 px-2 py-1"
      >
        <option value="">All Roles</option>
        <option value="STUDENT">Students</option>
        <option value="TA">Assistants</option>
        <option value="FACULTY">Faculty</option>
        <option value="ADMIN">Administrators</option>
      </select>
      <PeopleTable users={users} fetchUsers={fetchUsers} />
    </div>
  );
}
