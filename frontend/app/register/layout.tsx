import type { ReactNode } from "react";
import ProtectedRoute from "../(auth)/auth/ProtectedRoute";

export default function RegisterLayout({ children }: { children: ReactNode }) {
  return <ProtectedRoute>{children}</ProtectedRoute>;
}
