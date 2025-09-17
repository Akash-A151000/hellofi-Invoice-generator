"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAction } from "@/hooks/useAction";
import { signUp } from "@/actions/auth/signup";
import { useToast } from "@/contexts/ToastContext";

import { AuthLayout } from "./AuthLayout";
import { FormInput } from "./FormInput";
import { AuthButton } from "./AuthButton";
import { AuthLink } from "./AuthLink";

interface SignUpFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export function SignUpForm() {
  const [formData, setFormData] = useState<SignUpFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState<string>("");
  const router = useRouter();
  const { addToast } = useToast();

  // Use the useAction hook with your signUp action
  const { execute, isLoading, fieldErrors, error } = useAction(signUp, {
    onSuccess: (data) => {
      addToast("success", "User Created Successfully");
      router.push("/auth/signin");
    },
    onError: (error) => {
      setFormError(error);
      addToast("error", error);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear errors when user starts typing
    if (formError) setFormError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      setFormError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setFormError("Password must be at least 6 characters long");
      return;
    }

    // Execute the action
    execute({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
    });
  };

  return (
    <AuthLayout title="Create your account">
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <FormInput
            id="firstName"
            name="firstName"
            type="text"
            label="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <FormInput
            id="lastName"
            name="lastName"
            type="text"
            label="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <FormInput
          id="email"
          name="email"
          type="email"
          label="Email address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <FormInput
          id="password"
          name="password"
          type="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <FormInput
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />

        <AuthButton
          type="submit"
          loading={isLoading}
          loadingText="Creating account..."
        >
          Sign up
        </AuthButton>

        <AuthLink href="/auth/signin">
          Already have an account? Sign in
        </AuthLink>
      </form>
    </AuthLayout>
  );
}
