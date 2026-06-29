import { renderHook, act } from "@testing-library/react";

import useStep from "./use-step";

describe("useStep", () => {
  it("navigates within bounds", () => {
    const { result } = renderHook(() => useStep(3));
    expect(result.current[0]).toBe(1);
    expect(result.current[1].canGoToPrevStep).toBe(false);

    act(() => result.current[1].goToNextStep());
    expect(result.current[0]).toBe(2);

    act(() => result.current[1].goToNextStep());
    act(() => result.current[1].goToNextStep());
    expect(result.current[0]).toBe(3);
    expect(result.current[1].canGoToNextStep).toBe(false);
  });

  it("resets and clamps setStep", () => {
    const { result } = renderHook(() => useStep(3));
    act(() => result.current[1].setStep(99));
    expect(result.current[0]).toBe(3);
    act(() => result.current[1].reset());
    expect(result.current[0]).toBe(1);
  });
});
