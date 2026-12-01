import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { AuthProvider } from "../../../app/(auth)/auth/AuthProvider";
import ProtectedRoute from "../../../app/(auth)/auth/ProtectedRoute";

const { replace } = vi.hoisted(() => ({ replace: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    sessionStorage.clear();
    replace.mockClear();
  });

  function renderProtectedRoute() {
    return render(
      <AuthProvider>
        <ProtectedRoute>
          <p>Protected content</p>
        </ProtectedRoute>
      </AuthProvider>
    );
  }

  it("redirects signed-out visitors to sign-in without showing protected content", async () => {
    renderProtectedRoute();

    await waitFor(() => {
      expect(replace).toHaveBeenCalledWith("/sign-in");
    });
    expect(screen.queryByText("Protected content")).not.toBeInTheDocument();
  });

  it("shows protected content when a session token exists", async () => {
    sessionStorage.setItem("authToken", "test-token");

    renderProtectedRoute();

    expect(await screen.findByText("Protected content")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});
