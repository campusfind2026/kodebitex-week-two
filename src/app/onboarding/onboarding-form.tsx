"use client";

import { useActionState, useEffect, useState } from "react";
import { onboardingSchema } from "./schema";
import { submitOnboarding, type FormState } from "./action";

const initialState: FormState = {
  success: false,
  message: "",
};

type Values = {
  name: string;
  email: string;
  password: string;
  role: string;
};

export default function OnboardingForm() {
  const [step, setStep] = useState(1);

  const [values, setValues] = useState<Values>({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const [state, formAction, isPending] = useActionState(
    submitOnboarding,
    initialState
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const savedStep = Number(params.get("step"));

    if (savedStep >= 1 && savedStep <= 3) {
      setStep(savedStep);
    }
  }, []);

  function changeStep(nextStep: number) {
    setStep(nextStep);

    const params = new URLSearchParams(window.location.search);
    params.set("step", String(nextStep));

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params.toString()}`
    );
  }

  function updateValue(field: keyof Values, value: string) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  }

  function validateStep() {
    const fields =
      step === 1
        ? { name: values.name, email: values.email }
        : { password: values.password, role: values.role };

    const schema =
      step === 1
        ? onboardingSchema.pick({ name: true, email: true })
        : onboardingSchema.pick({ password: true, role: true });

    const result = schema.safeParse(fields);

    if (!result.success) {
      const newErrors: Record<string, string> = {};

      result.error.issues.forEach((issue) => {
        newErrors[String(issue.path[0])] = issue.message;
      });

      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  }

  function handleNext() {
    if (validateStep()) {
      changeStep(step + 1);
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-12">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-3xl font-bold text-slate-900">
          Create Your Account
        </h1>

        <p className="mb-8 text-slate-600">
          Complete the steps below to get started.
        </p>

        <div className="mb-6 flex justify-between font-semibold">
          {[1, 2, 3].map((number) => (
            <span
              key={number}
              className={step >= number ? "text-blue-600" : "text-slate-400"}
            >
              Step {number}
            </span>
          ))}
        </div>

        <div className="mb-8 h-2 rounded-full bg-slate-200">
          <div
            className="h-2 rounded-full bg-blue-600 transition-all"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        <form action={formAction}>
          {step === 1 && (
            <section>
              <h2 className="mb-5 text-xl font-semibold">Personal Details</h2>

              <label htmlFor="name" className="mb-2 block font-medium">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                value={values.name}
                onChange={(e) => updateValue("name", e.target.value)}
                onBlur={validateStep}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="mb-2 w-full rounded-lg border p-3"
                placeholder="Enter your name"
                required
              />
              {errors.name && (
                <p id="name-error" role="alert" className="mb-4 text-sm text-red-600">
                  {errors.name}
                </p>
              )}

              <label htmlFor="email" className="mb-2 block font-medium">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={(e) => updateValue("email", e.target.value)}
                onBlur={validateStep}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className="mb-2 w-full rounded-lg border p-3"
                placeholder="Enter your email"
                required
              />
              {errors.email && (
                <p id="email-error" role="alert" className="mb-4 text-sm text-red-600">
                  {errors.email}
                </p>
              )}
            </section>
          )}

          {step === 2 && (
            <section>
              <h2 className="mb-5 text-xl font-semibold">Account Details</h2>

              <label htmlFor="password" className="mb-2 block font-medium">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={values.password}
                onChange={(e) => updateValue("password", e.target.value)}
                onBlur={validateStep}
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? "password-error" : undefined}
                className="mb-2 w-full rounded-lg border p-3"
                placeholder="Minimum 8 characters"
                required
              />
              {errors.password && (
                <p id="password-error" role="alert" className="mb-4 text-sm text-red-600">
                  {errors.password}
                </p>
              )}

              <label htmlFor="role" className="mb-2 block font-medium">
                Your Role
              </label>
              <select
                id="role"
                name="role"
                value={values.role}
                onChange={(e) => updateValue("role", e.target.value)}
                onBlur={validateStep}
                aria-invalid={!!errors.role}
                aria-describedby={errors.role ? "role-error" : undefined}
                className="mb-2 w-full rounded-lg border p-3"
                required
              >
                <option value="">Select your role</option>
                <option value="Student">Student</option>
                <option value="Developer">Developer</option>
                <option value="Designer">Designer</option>
                <option value="Other">Other</option>
              </select>
              {errors.role && (
                <p id="role-error" role="alert" className="mb-4 text-sm text-red-600">
                  {errors.role}
                </p>
              )}
            </section>
          )}

          {step === 3 && (
            <section>
              <h2 className="mb-5 text-xl font-semibold">Review Your Details</h2>

              <div className="space-y-3 rounded-lg bg-slate-50 p-4">
                <p><strong>Name:</strong> {values.name}</p>
                <p><strong>Email:</strong> {values.email}</p>
                <p><strong>Role:</strong> {values.role}</p>
                <p><strong>Password:</strong> Set</p>
              </div>

              <input type="hidden" name="name" value={values.name} />
              <input type="hidden" name="email" value={values.email} />
              <input type="hidden" name="password" value={values.password} />
              <input type="hidden" name="role" value={values.role} />

              <p className="mt-4 text-sm text-slate-500">
                Your password is not displayed in this review.
              </p>
            </section>
          )}

          {state.message && (
            <p
              role="status"
              className={`mt-5 text-sm ${
                state.success ? "text-green-700" : "text-red-600"
              }`}
            >
              {state.message}
            </p>
          )}

          {state.errors && (
            <ul className="mt-3 text-sm text-red-600" role="alert">
              {Object.entries(state.errors).map(([field, messages]) =>
                messages.map((message, index) => (
                  <li key={`${field}-${index}`}>{message}</li>
                ))
              )}
            </ul>
          )}

          <div className="mt-8 flex justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => changeStep(step - 1)}
                className="rounded-lg border px-5 py-3"
              >
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isPending}
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-50"
              >
                {isPending ? "Submitting..." : "Submit"}
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
}