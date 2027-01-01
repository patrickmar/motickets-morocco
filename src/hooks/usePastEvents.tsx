import { useMemo } from "react";
import useFetch from "./useFetch";
import { mergePastEvents } from "../utils/functions";

// Past events for the home page and the All events page. Same shape as useFetch:
// { data: { data: [...] }, loading, error }.
const usePastEvents = () => {
  const currency = process.env.REACT_APP_CURRENCY;
  const past = useFetch(`/pasteventspercurrency/${currency}`);
  const all = useFetch(`/alleventspercurrency/${currency}`);

  const data = useMemo(() => {
    if (!past.data && !all.data) return past.data;
    return {
      ...(past.data || {}),
      data: mergePastEvents(past.data?.data, all.data?.data),
    };
  }, [past.data, all.data]);

  return {
    data,
    loading: past.loading || all.loading,
    error: past.error || all.error,
  };
};

export default usePastEvents;
