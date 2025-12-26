import { useState, useEffect, useRef } from 'react';

function useFetch(url, delay = 0) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const controllerRef = useRef(null);

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    controllerRef.current = controller;
    let isMounted = true;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        const json = await res.json();
        if (isMounted) setData(json);
      } catch (err) {
        if (err.name === 'AbortError') return;
        if (isMounted) setError(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    let timer = null;
    if (delay > 0) {
      timer = setTimeout(fetchData, delay);
    } else {
      fetchData();
    }

    return () => {
      isMounted = false;
      if (timer) clearTimeout(timer);
      controller.abort();
    };
  }, [url, delay]);

  return { data, loading, error };
}

export default useFetch;
