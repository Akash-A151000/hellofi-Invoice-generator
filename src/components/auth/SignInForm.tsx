// components/auth/SignInForm.tsx
"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/contexts/ToastContext";
import { AuthLayout } from "./AuthLayout";
import { FormInput } from "./FormInput";
import { AuthButton } from "./AuthButton";
import { AuthLink } from "./AuthLink";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Client-side validation
    if (!email || !password) {
      addToast("error", "Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false, // Keep this false to handle redirect manually
      });

      if (result?.error) {
        // Handle different error cases with toast
        if (result.error.includes("No user found")) {
          addToast("error", "No account found with this email address");
        } else if (result.error.includes("Invalid password")) {
          addToast("error", "Incorrect password. Please try again.");
        } else if (result.error.includes("CredentialsSignin")) {
          addToast("error", "Invalid email or password");
        } else {
          addToast("error", "Sign in failed. Please try again.");
        }
      } else if (result?.ok) {
        // Successful sign in
        addToast("success", "Signed in successfully!");

        // Use replace instead of push to avoid back button issues
        // and remove the refresh() call
        router.replace("/create/invoice");
      }
    } catch (error) {
      console.error("Sign in error:", error);
      addToast("error", "An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Sign in to your account">
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <FormInput
            id="email"
            name="email"
            type="email"
            label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
          <FormInput
            id="password"
            name="password"
            type="password"
            label="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>

        <AuthButton type="submit" loading={loading} loadingText="Signing in...">
          Sign in
        </AuthButton>

        {/* <AuthLink href="/auth/signup">Do not have an account? Sign up</AuthLink> */}
      </form>
    </AuthLayout>
  );
}
