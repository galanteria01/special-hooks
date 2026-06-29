import { renderHook, act } from "@testing-library/react";

import useCounter from "./use-counter";

describe("useCounter", () => {
  it("starts at the initial value", () => {
    const { result } = renderHook(() => useCounter(5));
    expect(result.current.count).toBe(5);
  });

  it("increments and decrements", () => {
    const { result } = renderHook(() => useCounter(0));
    act(() => result.current.increment());
    expect(result.current.count).toBe(1);
    act(() => result.current.decrement());
    expect(result.current.count).toBe(0);
  });

  it("supports custom step amounts", () => {
    const { result } = renderHook(() => useCounter(0));
    act(() => result.current.increment(5));
    expect(result.current.count).toBe(5);
  });

  it("clamps to min and max", () => {
    const { result } = renderHook(() =>
      useCounter(0, { min: 0, max: 2 })
    );
    act(() => result.current.increment(10));
    expect(result.current.count).toBe(2);
    act(() => result.current.decrement(10));
    expect(result.current.count).toBe(0);
  });

  it("sets and resets", () => {
    const { result } = renderHook(() => useCounter(3));
    act(() => result.current.set(9));
    expect(result.current.count).toBe(9);
    act(() => result.current.reset());
    expect(result.current.count).toBe(3);
  });
});
