import { renderHook, act } from "@testing-library/react";

import useToggle from "./use-toggle";

describe("useToggle", () => {
  it("defaults to false and toggles", () => {
    const { result } = renderHook(() => useToggle());
    expect(result.current[0]).toBe(false);
    act(() => result.current[1].toggle());
    expect(result.current[0]).toBe(true);
  });

  it("setTrue / setFalse / set work", () => {
    const { result } = renderHook(() => useToggle(false));
    act(() => result.current[1].setTrue());
    expect(result.current[0]).toBe(true);
    act(() => result.current[1].setFalse());
    expect(result.current[0]).toBe(false);
    act(() => result.current[1].set(true));
    expect(result.current[0]).toBe(true);
  });

  it("keeps stable action identities across renders", () => {
    const { result, rerender } = renderHook(() => useToggle());
    const first = result.current[1];
    rerender();
    expect(result.current[1]).toBe(first);
  });
});
