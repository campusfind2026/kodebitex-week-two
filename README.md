KODEBITEX – Week 2

Multi-Step Onboarding Wizard & Form Validation

KODEBITEX is an interactive multi-step onboarding application developed using Next.js, React 19, TypeScript, and Zod.

Features

- Multi-step onboarding form with three steps.
- Client-side form validation using Zod.
- Server-side validation using Next.js Server Actions.
- Form state management using React's "useActionState".
- URL query parameter persistence for step navigation.
- Accessible form inputs with ARIA attributes.
- Keyboard-friendly navigation.
- Responsive mobile-friendly interface.

Technologies Used

- Next.js
- React 19
- TypeScript
- Zod
- Tailwind CSS

Project Structure

- "src/app/onboarding/page.tsx" – Onboarding page.
- "src/app/onboarding/onboarding-form.tsx" – Interactive form.
- "src/app/onboarding/action.ts" – Server-side form validation.
- "src/app/onboarding/schema.ts" – Shared Zod validation schema.

Getting Started

Install dependencies:

npm install

Start the development server:

npm run dev

Open "http://localhost:3000" in your browser.

Project Goal

To build a secure, accessible, and responsive onboarding experience with consistent client-side and server-side form validation.
## Week 2 Submission

- Feature branch: `feat/form-validation`
- Includes multi-step onboarding and Zod form validation.
- Includes client-side and server-side validation.
- Includes responsive design and accessibility support.nn

Developed as part of the KODEBITEX Internship – Week 2.
