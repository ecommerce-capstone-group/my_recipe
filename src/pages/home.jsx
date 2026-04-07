import { useGetMealsQuery } from '../services/mealApi';
import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';


function Home() {
  const { data, isLoading } = useGetMealsQuery();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [search]);

  if (isLoading || !data) return <p>Loading...</p>;

  const meals = data.meals || [];

  // SEARCH
  const filteredMeals = meals.filter(meal =>
    meal.strMeal.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION
  const perPage = 6;
  const totalPages = Math.ceil(filteredMeals.length / perPage);

  const start = (page - 1) * perPage;
  const currentMeals = filteredMeals.slice(start, start + perPage);

  return (
    <div className="container">
      <h1>Seafood Recipes</h1>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid">
        {currentMeals.map(meal => (
          <RecipeCard key={meal.idMeal} meal={meal} />
        ))}
      </div>

      {filteredMeals.length === 0 && <p style={{ textAlign: 'center' }}>No recipes found.</p>}

      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        <span>Page {page} of {totalPages}</span>

        <button onClick={() => setPage(page + 1)} disabled={page === totalPages || totalPages === 0}>
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;