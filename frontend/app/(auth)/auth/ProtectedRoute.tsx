"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isReady, isSignedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isReady && !isSignedIn) {
      router.replace("/sign-in");
    }
  }, [isReady, isSignedIn, router]);

  if (!isReady || !isSignedIn) {
    return (
      <p className="loading-state" role="status">
        Checking your sign-in...
      </p>
    );
  }

  return children;
}
