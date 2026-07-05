"use client";
import { signOut } from "next-auth/react";
import { ThemeToggle } from "./theme-toggle";
export const LogOut = () => {
  async function youareout() {
    await signOut({
      redirectTo: "/",
    });
  }
  return (
    <div className="p-2">
      <button
        onClick={youareout}
        className="px-5 py-2 bg-blue-800 rounded-md text-white"
      >
        Logout
      </button>
    </div>
  );
};
