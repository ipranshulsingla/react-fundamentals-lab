import { useState } from 'react';

/**
 * Task A (see README for every requirement):
 * - controlled "Email" and "Password" inputs with labels
 * - "Show password" checkbox
 * - <p role="alert"> when the password is too short
 * - "Sign up" button disabled until valid
 * - on submit: no reload, onSubmit({ email, password }), clear fields
 */
export default function SignupForm({ onSubmit }) {
  return (
    <form>
      <label>
        Email <input />
      </label>
      <button>Sign up</button>
    </form>
  );
}

void useState; // delete once used
