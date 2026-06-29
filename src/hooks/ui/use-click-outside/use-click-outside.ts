import { RefObject, useEffect, useRef } from "react";

type Handler = (event: MouseEvent | TouchEvent) => void;

export default function useClickOutside<T extends HTMLElement = HTMLElement>(
  handler: Handler,
  events: Array<"mousedown" | "touchstart" | "click"> = ["mousedown", "touchstart"]
): RefObject<T> {
  const ref = useRef<T>(null);
  const savedHandler = useRef(handler);

  useEffect(() => {
    savedHandler.current = handler;
  }, [handler]);

  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      const el = ref.current;
      if (!el || el.contains(event.target as Node)) return;
      savedHandler.current(event);
    };

    events.forEach((event) =>
      document.addEventListener(event, listener as EventListener)
    );

    return () => {
      events.forEach((event) =>
        document.removeEventListener(event, listener as EventListener)
      );
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events.join(",")]);

  return ref;
}
