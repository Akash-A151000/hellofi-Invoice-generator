"use client";

import { signOut } from "next-auth/react";

export default function SignOutButton() {
  const handleSignOut = () => {
    signOut({ callbackUrl: "/auth/signin" });
  };

  return (
    <button
      onClick={handleSignOut}
      style={{
        padding: "5px 15px",
        backgroundColor: "#ff4757",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      Sign Out
    </button>
  );
}
