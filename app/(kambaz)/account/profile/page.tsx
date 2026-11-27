"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAccountContext, type User } from "../AccountContext";
import * as client from "../client";

const control = "mb-2 w-full rounded border border-neutral-300 px-3 py-2";

export default function Profile() {
  const { currentUser, setCurrentUser, ready } = useAccountContext();
  const router = useRouter();
  const [profile, setProfile] = useState<User | null>(null);
  const view = profile ?? currentUser;

  useEffect(() => {
    if (ready && !currentUser) router.push("/account/signin");
  }, [ready, currentUser, router]);

  const updateProfile = async () => {
    if (!view) return;
    const updated = await client.updateUser(view);
    setCurrentUser(updated);
    setProfile(updated);
  };

  const signout = async () => {
    await client.signout();
    setCurrentUser(null);
    router.push("/account/signin");
  };

  if (!ready || !view) return null;
  return (
    <div id="wd-profile-screen" className="max-w-sm">
      <h1 className="mb-3 text-2xl font-semibold">Profile</h1>
      <input
        id="wd-username"
        value={view.username}
        onChange={(e) => setProfile({ ...view, username: e.target.value })}
        placeholder="username"
        className={`wd-username ${control}`}
      />
      {/* on your own */}
      <input
        value={view.password}
        onChange={(e) => setProfile({ ...view, password: e.target.value })}
        placeholder="password"
        type="password"
        className={`wd-password ${control}`}
      />
      <input
        value={view.firstName}
        onChange={(e) => setProfile({ ...view, firstName: e.target.value })}
        placeholder="First Name"
        id="wd-firstname"
        className={control}
      />
      <input
        value={view.lastName}
        onChange={(e) => setProfile({ ...view, lastName: e.target.value })}
        placeholder="Last Name"
        id="wd-lastname"
        className={control}
      />
      <input
        value={view.email}
        onChange={(e) => setProfile({ ...view, email: e.target.value })}
        type="email"
        id="wd-email"
        className={control}
      />
      <select
        value={view.role}
        onChange={(e) => setProfile({ ...view, role: e.target.value })}
        id="wd-role"
        className={control}
      >
        <option value="USER">User</option>
        <option value="ADMIN">Admin</option>
        <option value="FACULTY">Faculty</option>
        <option value="STUDENT">Student</option>
      </select>
      <button
        type="button"
        onClick={updateProfile}
        id="wd-update-profile-btn"
        className="mt-2 block w-full rounded bg-blue-600 px-3 py-2 text-center text-white"
      >
        Update
      </button>
      <button
        type="button"
        onClick={signout}
        id="wd-signout-btn"
        className="mt-2 block w-full rounded bg-red-600 px-3 py-2 text-center text-white"
      >
        Sign out
      </button>
    </div>
  );
}
