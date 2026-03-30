import { useState } from "react";
import axios from "axios";

function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchFood = async (query) => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get(
        "https://world.openfoodfacts.org/cgi/search.pl",
        {
          params: { search_terms: query, json: true },
        }
      );

      const filtered = res.data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ""
      );

      setResults(filtered);
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return { results, loading, error, searchFood };
}

export default useFoodSearch;