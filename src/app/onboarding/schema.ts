import { z } from "zod";

export const onboardingSchema = z.object({
  name: z.string().min(2, "Name must contain at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must contain at least 8 characters."),
  role: z.string().min(1, "Please select your role."),
});

export type OnboardingData = z.infer<typeof onboardingSchema>;