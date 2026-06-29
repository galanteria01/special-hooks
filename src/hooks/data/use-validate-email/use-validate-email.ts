import { useMemo } from "react";

const EMAIL_REGEX =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

export default function useValidateEmail(email: string): boolean {
  return useMemo(() => {
    if (typeof email !== "string") return false;
    return EMAIL_REGEX.test(email.toLowerCase());
  }, [email]);
}
