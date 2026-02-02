import useAuthStore from "./authStore";
import { test, expect } from "vitest";

test("login works", () => {
  // Before login
  expect(useAuthStore.getState().isLoggedIn).toBe(false);

  // Login
  useAuthStore.getState().login("demo@crypto.app", "demo123");

  // After login
  expect(useAuthStore.getState().isLoggedIn).toBe(true);
});
