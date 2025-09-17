// app/page.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "loading") return;

    if (session) {
      router.push("/create/invoice");
    } else {
      router.push("/auth/signin");
    }
  }, [session, status, router]);

  if (status === "loading") {
    return (
      <div className="h-full flex flex-row justify-center items-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-row justify-center items-center">
      <p>Redirecting...</p>
    </div>
  );
}
