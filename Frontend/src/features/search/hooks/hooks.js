// hooks/useSearch.js
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setSearchQuery,
  setSearchResults,
  setSearchLoading,
  setSearchError,
} from "../state/searchSlice";
import { searchProducts } from "../service/search.api";

export const useSearch = () => {
  const dispatch = useDispatch();
  const searchState = useSelector((state) => state.search ?? {});
  const {
    query = "",
    results = [],
    loading = false,
    error = null,
  } = searchState;

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!query.trim()) {
        dispatch(setSearchResults([]));
        return;
      }

      try {
        dispatch(setSearchLoading());
        const data = await searchProducts(query);
        const products = Array.isArray(data?.products)
          ? data.products
          : Array.isArray(data?.data)
            ? data.data
            : [];

        dispatch(setSearchResults(products));
      } catch (err) {
        dispatch(
          setSearchError(
            err?.response?.data?.message || "Search failed"
          )
        );
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, dispatch]);

  return {
    query,
    results,
    loading,
    error,
    setQuery: (q) => dispatch(setSearchQuery(q)),
  };
};