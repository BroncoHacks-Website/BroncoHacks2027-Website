"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import AuthCard from "../auth/AuthCard";
import AuthInput from "../auth/AuthInput";
import AuthSubmitButton from "../auth/AuthSubmitButton";
import { useAuth } from "../auth/AuthProvider";
import {
  hasValidationErrors,
  SubmitState,
  validateSignIn,
} from "../auth/validation";

export default function SignInPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const newErrors = validateSignIn({
      email,
      password,
    });

    setErrors(newErrors);
    setSubmitError("");

    if (hasValidationErrors(newErrors)) {
      setSubmitState("error");
      return;
    }

    try {
      setSubmitState("submitting");
      await signIn({ email, password });
      setSubmitState("success");
      router.push("/teams"); // redirect to /teams on success
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Unable to sign in.");
      setSubmitState("error");
    }
  };

  return (
    <AuthCard
      title="Welcome Back"
      subtitle="Sign in to your account to continue"
    >
      <form className="form" onSubmit={handleSubmit}>
        <AuthInput
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={email}
          onChange={(value) => {
            setEmail(value);
            setSubmitState("idle");
          }}
          error={errors.email}
        />

        <AuthInput
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={password}
          onChange={(value) => {
            setPassword(value);
            setSubmitState("idle");
          }}
          error={errors.password}
        />

        <AuthSubmitButton
          isSubmitting={submitState === "submitting"}
          loadingText="Signing in..."
          defaultText="Sign in"
        />

        {submitState === "success" && (
          <p className="status-open">Successfully signed in.</p>
        )}

        {submitState === "error" && (
          <p className="status-full">
            {submitError || "Please fix the highlighted errors."}
          </p>
        )}
      </form>
    </AuthCard>
  );
}