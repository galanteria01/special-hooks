import { renderHook } from "@testing-library/react";

import usePrevious from "./use-previous";

describe("usePrevious", () => {
  it("is undefined on first render and tracks the prior value", () => {
    const { result, rerender } = renderHook(({ value }) => usePrevious(value), {
      initialProps: { value: 0 },
    });

    expect(result.current).toBeUndefined();

    rerender({ value: 1 });
    expect(result.current).toBe(0);

    rerender({ value: 2 });
    expect(result.current).toBe(1);
  });
});
