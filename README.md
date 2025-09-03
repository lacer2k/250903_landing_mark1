# Ultra Modern Landing Page

This project is a visually striking, modern landing page with a sign-up form to capture user information and submit it to Supabase, inspired by the XLANDER design. It's built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern & Responsive Design**: A sleek, dark-themed UI that adapts beautifully to all screen sizes, from mobile to desktop.
- **Dynamic Background**: A subtle grayscale and blurred background image with a dot pattern overlay for a high-tech feel.
- **Reusable Components**: The UI is broken down into logical, reusable React components for better maintainability.
- **Interactive Sign-up Form**: A user-friendly form with client-side validation, loading states, and clear success/error feedback.
- **Supabase Integration**: Seamlessly captures user registration data and saves it to a Supabase backend. Includes a mock mode for development without requiring Supabase credentials.

## Tech Stack

- **Frontend**:
  - [React](https://reactjs.org/)
  - [TypeScript](https://www.typescriptlang.org/)
  - [Tailwind CSS](https://tailwindcss.com/)
- **Backend**:
  - [Supabase](https://supabase.io/) (for data storage)

## Project Structure

The project is organized into the following main directories and files:

```
.
├── components/
│   ├── Header.tsx       # The top navigation bar
│   ├── Hero.tsx         # The main hero section with CTA buttons
│   └── SignUpForm.tsx   # The user registration form
├── services/
│   └── supabase.ts      # Logic for communicating with Supabase
├── App.tsx              # Main application component and layout
├── index.html           # The main HTML file
├── index.tsx            # React application entry point
├── metadata.json        # Project metadata
└── types.ts             # Shared TypeScript type definitions
```

## Getting Started

### Prerequisites

This project is designed to run in a specific development environment where dependencies like React are provided via an `importmap`.

### Environment Variables

To connect the form to your Supabase project, you need to set up the following environment variables:

- `SUPABASE_URL`: Your Supabase project URL.
- `SUPABASE_KEY`: Your Supabase project's `anon` key.

If these variables are not provided, the application will run in a "mock" mode, simulating form submissions without actually sending data to a backend. This is useful for UI development and testing.

### Supabase Setup

1.  Create a new project on [Supabase](https://supabase.io/).
2.  Navigate to the "Table Editor" section.
3.  Create a new table named `registrations`.
4.  Add the following columns to the table:
    - `id` (int8, primary key, auto-incrementing)
    - `created_at` (timestamptz, with a default value of `now()`)
    - `full_name` (text)
    - `email` (text)
    - `phone_number` (text)
5.  Make sure Row Level Security (RLS) is disabled for the `registrations` table or that you have appropriate policies in place to allow insertions. For a simple public sign-up form, you can create a policy that allows public `INSERT` access.

## How It Works

- The `App.tsx` component sets up the main layout, including the background image and pattern overlay.
- `Header.tsx` displays the brand logo and navigation links.
- `Hero.tsx` contains the main marketing copy and calls to action, and it includes the `SignUpForm`.
- `SignUpForm.tsx` manages the form's state (input values, submission status). When the user submits the form, it calls the `submitRegistration` function from `services/supabase.ts`.
- `services/supabase.ts` checks for Supabase credentials. If they exist, it attempts to insert the data into the `registrations` table. If not, it simulates a successful API call after a short delay.
