import { renderHook } from "@testing-library/react";

import useValidateEmail from "./use-validate-email";

describe("useValidateEmail", () => {
  it("accepts valid addresses", () => {
    const { result } = renderHook(() => useValidateEmail("user@example.com"));
    expect(result.current).toBe(true);
  });

  it("rejects invalid addresses", () => {
    const { result } = renderHook(() => useValidateEmail("not-an-email"));
    expect(result.current).toBe(false);
  });
});
