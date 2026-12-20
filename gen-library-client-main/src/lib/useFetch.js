import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "./api";

const SLOW_AFTER_MS = 4000;

// Loads an API path. `slow` turns true when the server is probably waking up.
export function useFetch(path) {
  const [state, setState] = useState({ path, data: null, error: null });
  const [slow, setSlow] = useState(false);
  const latest = useRef(0);

  const load = useCallback(async () => {
    const request = ++latest.current;
    const timer = setTimeout(() => latest.current === request && setSlow(true), SLOW_AFTER_MS);
    const result = await api(path).then(
      data => ({ path, data, error: null }),
      error => ({ path, data: null, error }),
    );
    clearTimeout(timer);
    if (latest.current !== request) return;
    setSlow(false);
    // A failed background refresh keeps what is already on screen.
    setState(previous => (result.error && previous.path === path && previous.data ? previous : result));
  }, [path]);

  useEffect(() => {
    load();
    return () => { latest.current += 1; };
  }, [load]);

  const retry = useCallback(() => {
    setState({ path, data: null, error: null });
    return load();
  }, [load, path]);

  const setData = useCallback(update => {
    setState(previous => ({ ...previous, data: update(previous.data) }));
  }, []);

  const current = state.path === path ? state : { data: null, error: null };
  const loading = !current.data && !current.error;
  return { data: current.data, error: current.error, loading, slow: slow && loading, refresh: load, retry, setData };
}
