import axios from "axios";
import { useEffect, useState } from "react";
import api, { apiError } from "../api/Client";

// GET `url` with `params`, and re-fetch whenever they change (or when reload() is called).
// Keeps the previous data on screen while loading, and ignores out-of-date responses.
export default function useApiList(url, params) {
  const [state, setState] = useState({ data: null, loading: true, error: "" });
  const [tick, setTick] = useState(0);
  const key = JSON.stringify(params);

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: "" }));
    api
      .get(url, { params, signal: controller.signal })
      .then((res) => setState({ data: res.data, loading: false, error: "" }))
      .catch((err) => {
        if (axios.isCancel(err)) return;
        setState({ data: null, loading: false, error: apiError(err).message });
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, key, tick]);

  return { ...state, reload: () => setTick((t) => t + 1) };
}