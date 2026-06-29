import { renderHook } from "@testing-library/react";

import useIsMounted from "./use-is-mounted";

describe("useIsMounted", () => {
  it("reports mounted state", () => {
    const { result, unmount } = renderHook(() => useIsMounted());
    expect(result.current()).toBe(true);
    unmount();
    expect(result.current()).toBe(false);
  });
});
