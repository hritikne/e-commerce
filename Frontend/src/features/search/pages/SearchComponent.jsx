import { useSearch } from "../hook/useSearch";

const SearchComponent = () => {
  const { query, setQuery, results = [], loading } = useSearch();

  return (
    <>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />

      {loading && <p>Loading...</p>}

      {results?.map((item) => (
        <div key={item._id}>{item.title}</div>
      ))}
    </>
  );
};