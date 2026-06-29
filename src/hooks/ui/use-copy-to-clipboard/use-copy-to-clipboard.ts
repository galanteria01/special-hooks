import { useCallback, useRef, useState } from "react";

import { copyText } from "../../../utils/copy-text";

export interface UseCopyToClipboardOptions {
  /** How long `copied` stays true, in ms. Defaults to 2000. */
  timeout?: number;
}

export interface UseCopyToClipboardReturn {
  copied: boolean;
  error: Error | null;
  copy: (text: string) => Promise<boolean>;
}

export default function useCopyToClipboard(
  { timeout = 2000 }: UseCopyToClipboardOptions = {}
): UseCopyToClipboardReturn {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const copy = useCallback(
    async (text: string) => {
      setError(null);
      const success = await copyText(text);

      if (success) {
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setCopied(false), timeout);
      } else {
        setCopied(false);
        setError(new Error("Failed to copy to clipboard"));
      }

      return success;
    },
    [timeout]
  );

  return { copied, error, copy };
}
