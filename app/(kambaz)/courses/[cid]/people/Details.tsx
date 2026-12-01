"use client";

import { useEffect, useState } from "react";
import { FaCheck, FaPen, FaUserCircle } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";
import { emptyUser, type User } from "../../../account/AccountContext";
import * as client from "../../../account/client";

export default function PeopleDetails({
  uid,
  onClose,
}: {
  uid: string | null;
  onClose: () => void;
}) {
  const [user, setUser] = useState<User>(emptyUser);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [editing, setEditing] = useState(false);

  const fetchUser = async () => {
    if (!uid) return;
    const person = await client.findUserById(uid);
    setUser(person);
    setName(`${person.firstName || ""} ${person.lastName || ""}`.trim());
    setEmail(person.email || "");
    setRole(person.role || "STUDENT");
  };
  useEffect(() => {
    if (uid) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void fetchUser();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  const saveUser = async () => {
    const [firstName, ...rest] = name.split(" ");
    const updatedUser = {
      ...user,
      firstName,
      lastName: rest.join(" "),
      email,
      role,
    };
    await client.updateUser(updatedUser);
    setUser(updatedUser);
    setEditing(false);
    onClose();
  };

  const removeUser = async () => {
    if (!uid) return;
    await client.deleteUser(uid);
    onClose();
  };

  if (!uid) return null;
  return (
    <div className="wd-people-details fixed top-0 end-0 bottom-0 z-20 w-full max-w-sm overflow-auto bg-white p-4 shadow">
      <button type="button" onClick={onClose} className="wd-close-details absolute end-2 top-2">
        <IoCloseSharp className="text-3xl" />
      </button>
      <div className="mt-2 text-center">
        <FaUserCircle className="inline text-4xl text-neutral-500" />
      </div>
      <hr />
      <div className="wd-name text-lg text-red-700">
        {!editing && (
          <span onClick={() => setEditing(true)}>
            {user.firstName} {user.lastName}
          </span>
        )}
        {editing && (
          <input
            className="w-full rounded border border-neutral-300 px-2 py-1"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void saveUser();
            }}
          />
        )}
        {!editing && (
          <button type="button" onClick={() => setEditing(true)} className="ms-2">
            <FaPen />
          </button>
        )}
        {editing && (
          <button type="button" onClick={() => void saveUser()} className="ms-2">
            <FaCheck />
          </button>
        )}
      </div>
      {/* on your own */}
      <label className="mt-2 block text-sm">
        Email
        <input
          type="email"
          className="wd-email mt-1 w-full rounded border border-neutral-300 px-2 py-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="mt-2 block text-sm">
        Role
        <select
          className="wd-role-select mt-1 w-full rounded border border-neutral-300 px-2 py-1"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="STUDENT">STUDENT</option>
          <option value="TA">TA</option>
          <option value="FACULTY">FACULTY</option>
          <option value="ADMIN">ADMIN</option>
        </select>
      </label>
      <b>Roles:</b> <span className="wd-roles">{user.role}</span>
      <br />
      <b>Login ID:</b> <span className="wd-login-id">{user.loginId}</span>
      <br />
      <b>Section:</b> <span className="wd-section">{user.section}</span>
      <br />
      <b>Total Activity:</b>{" "}
      <span className="wd-total-activity">{user.totalActivity}</span>
      <br />
      <button
        type="button"
        onClick={() => void removeUser()}
        className="wd-delete float-end mt-3 rounded bg-red-600 px-3 py-1 text-sm text-white"
      >
        Delete
      </button>
      <button
        type="button"
        onClick={onClose}
        className="wd-cancel float-end me-2 mt-3 rounded bg-neutral-200 px-3 py-1 text-sm"
      >
        Cancel
      </button>
    </div>
  );
}
