import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import ErrorMessage from "../components/ErrorMessage";
import useFoodSearch from "../hooks/useFoodSearch";

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch();

  return (
    <div>
      <SearchBar onSearch={searchFood} />

      {loading && <p>Loading...</p>}

      {error && <ErrorMessage message={error} />}

      {!loading && results.length === 0 && !error && (
        <p>Start searching...</p>
      )}

      {!loading && results.length > 0 && (
        <FoodList products={results} />
      )}
    </div>
  );
}

export default HomePage;
