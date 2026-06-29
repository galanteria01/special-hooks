import { renderHook } from "@testing-library/react";

import useInterval from "./use-interval";

describe("useInterval", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("calls the callback on each tick", () => {
    const callback = jest.fn();
    renderHook(() => useInterval(callback, 100));

    jest.advanceTimersByTime(350);
    expect(callback).toHaveBeenCalledTimes(3);
  });

  it("pauses when delay is null", () => {
    const callback = jest.fn();
    renderHook(() => useInterval(callback, null));

    jest.advanceTimersByTime(1000);
    expect(callback).not.toHaveBeenCalled();
  });
});
