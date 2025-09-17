// actions/auth/signup.ts
"use server";

import bcrypt from "bcryptjs";
import db from "@/db";
import { z } from "zod";
import { createSafeAction, ActionState } from "@/lib/create-safe-action";

// Validation schema
const signUpSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

type InputType = z.infer<typeof signUpSchema>;
type ReturnType = {
  success?: boolean;
  userId?: string;
  message?: string;
};

// Export the handler function separately
export const signUpHandler = async (
  data: InputType
): Promise<ActionState<InputType, ReturnType>> => {
  try {
    const { firstName, lastName, email, password } = data;

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return { error: "User already exists with this email" };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await db.user.create({
      data: {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.toLowerCase(),
        password: hashedPassword,
      },
    });

    return {
      data: {
        success: true,
        userId: user.id,
        message: "Account created successfully",
      },
    };
  } catch (error) {
    console.error("Sign up error:", error);

    // Handle Prisma errors
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2002") {
        return { error: "User already exists with this email" };
      }
    }

    // Handle generic errors
    if (error instanceof Error) {
      return { error: "Failed to create account. Please try again." };
    }

    return { error: "An unexpected error occurred" };
  }
};

// Create and export the safe action
export const signUp = createSafeAction(signUpSchema, signUpHandler);
