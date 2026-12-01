import type { ReactNode } from "react";
import ProtectedRoute from "../(auth)/auth/ProtectedRoute";

export default function ProfilesLayout({ children }: { children: ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
