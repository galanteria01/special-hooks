import { renderHook, act, waitFor } from "@testing-library/react";

import useCopyToClipboard from "./use-copy-to-clipboard";

describe("useCopyToClipboard", () => {
  beforeEach(() => {
    Object.assign(navigator, {
      clipboard: { writeText: jest.fn().mockResolvedValue(undefined) },
    });
  });

  it("copies text and flips `copied`, then resets after the timeout", async () => {
    jest.useFakeTimers();
    const { result } = renderHook(() => useCopyToClipboard({ timeout: 1000 }));

    await act(async () => {
      await result.current.copy("hello");
    });

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);

    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(result.current.copied).toBe(false);
    jest.useRealTimers();
  });

  it("sets an error when copying fails", async () => {
    Object.assign(navigator, {
      clipboard: { writeText: jest.fn().mockRejectedValue(new Error("nope")) },
    });
    // execCommand is unavailable in jsdom, so the fallback also fails.
    const { result } = renderHook(() => useCopyToClipboard());

    await act(async () => {
      await result.current.copy("x");
    });

    await waitFor(() => expect(result.current.error).not.toBeNull());
    expect(result.current.copied).toBe(false);
  });
});
