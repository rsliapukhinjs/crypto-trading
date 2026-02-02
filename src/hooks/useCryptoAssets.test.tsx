// Simple smoke test version
import { renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import useCryptoAssets from "./useCryptoAssets";
import { test, expect } from "vitest";

const createWrapper = () => {
  const queryClient = new QueryClient();
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

test("hook can be rendered", () => {
  const { result } = renderHook(() => useCryptoAssets(), {
    wrapper: createWrapper(),
  });

  expect(result.current).toBeDefined();
  expect(typeof result.current.refetch).toBe("function");
});
