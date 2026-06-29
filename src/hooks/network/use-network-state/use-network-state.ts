import { useEffect, useState } from "react";

import { isBrowser } from "../../../utils/is-browser";

export interface NetworkState {
  online: boolean;
  downlink?: number;
  effectiveType?: string;
  rtt?: number;
  saveData?: boolean;
}

interface NavigatorConnection {
  downlink?: number;
  effectiveType?: string;
  rtt?: number;
  saveData?: boolean;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

function getConnection(): NavigatorConnection | undefined {
  if (!isBrowser) return undefined;
  const nav = navigator as Navigator & {
    connection?: NavigatorConnection;
    mozConnection?: NavigatorConnection;
    webkitConnection?: NavigatorConnection;
  };
  return nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
}

function getNetworkState(): NetworkState {
  if (!isBrowser) return { online: true };
  const connection = getConnection();
  return {
    online: navigator.onLine,
    downlink: connection?.downlink,
    effectiveType: connection?.effectiveType,
    rtt: connection?.rtt,
    saveData: connection?.saveData,
  };
}

export default function useNetworkState(): NetworkState {
  const [state, setState] = useState<NetworkState>(getNetworkState);

  useEffect(() => {
    if (!isBrowser) return;

    const update = () => setState(getNetworkState());

    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    const connection = getConnection();
    connection?.addEventListener?.("change", update);

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return state;
}

export function useOnline(): boolean {
  return useNetworkState().online;
}
