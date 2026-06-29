import { renderHook } from "@testing-library/react";

import useUpdateEffect from "./use-update-effect";

describe("useUpdateEffect", () => {
  it("skips the initial mount and runs on updates", () => {
    const effect = jest.fn();
    const { rerender } = renderHook(({ dep }) => useUpdateEffect(effect, [dep]), {
      initialProps: { dep: 0 },
    });

    expect(effect).not.toHaveBeenCalled();

    rerender({ dep: 1 });
    expect(effect).toHaveBeenCalledTimes(1);
  });
});
