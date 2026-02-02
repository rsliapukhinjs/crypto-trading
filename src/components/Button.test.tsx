import { render, screen, fireEvent } from "@testing-library/react";
import Button from "./Button";
import { test, vi, expect } from "vitest";

test("button works", () => {
  // 1. Render
  const handleClick = vi.fn();
  render(<Button onClick={handleClick}>Test</Button>);

  // 2. Find button
  const button = screen.getByText("Test");

  // 3. Click it
  fireEvent.click(button);

  // 4. Verify
  expect(handleClick).toHaveBeenCalled();
});
