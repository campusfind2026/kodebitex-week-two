"use server";

import { onboardingSchema } from "./schema";

export type FormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitOnboarding(
  previousState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = onboardingSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: formData.get("role"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  return {
    success: true,
    message: "Your onboarding form was submitted successfully!",
  };
}