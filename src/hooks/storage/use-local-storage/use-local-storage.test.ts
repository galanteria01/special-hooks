import { renderHook, act } from "@testing-library/react";

import useLocalStorage from "./use-local-storage";

describe("useLocalStorage", () => {
  beforeEach(() => window.localStorage.clear());

  it("uses the initial value and persists updates", () => {
    const { result } = renderHook(() => useLocalStorage("count", 0));
    expect(result.current.value).toBe(0);

    act(() => result.current.setValue(5));
    expect(result.current.value).toBe(5);
    expect(JSON.parse(window.localStorage.getItem("count")!)).toBe(5);
  });

  it("supports functional updates", () => {
    const { result } = renderHook(() => useLocalStorage("n", 1));
    act(() => result.current.setValue((prev) => prev + 1));
    expect(result.current.value).toBe(2);
  });

  it("removes the key and falls back to the initial value", () => {
    const { result } = renderHook(() => useLocalStorage("k", "init"));
    act(() => result.current.setValue("changed"));
    act(() => result.current.remove());
    expect(result.current.value).toBe("init");
    expect(window.localStorage.getItem("k")).toBeNull();
  });
});
