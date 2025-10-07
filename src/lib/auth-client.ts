import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NODE_ENV === "production" 
    ? "https://your-domain.com" 
    : "http://localhost:3000",
  fetchOptions: {
    onError: (context) => {
      // Handle network errors gracefully
      if (context.error.message.includes('Failed to fetch')) {
        console.warn('Auth server not available, user will need to sign in');
      }
    },
  },
});
