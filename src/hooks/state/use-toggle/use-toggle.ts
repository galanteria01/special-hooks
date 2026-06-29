import { useCallback, useMemo, useState } from "react";

export interface UseToggleActions {
  toggle: () => void;
  setTrue: () => void;
  setFalse: () => void;
  set: (value: boolean) => void;
}

export default function useToggle(
  initialValue: boolean = false
): [boolean, UseToggleActions] {
  const [value, setValue] = useState<boolean>(initialValue);

  const toggle = useCallback(() => setValue((prev) => !prev), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  const set = useCallback((next: boolean) => setValue(next), []);

  const actions = useMemo(
    () => ({ toggle, setTrue, setFalse, set }),
    [toggle, setTrue, setFalse, set]
  );

  return [value, actions];
}
