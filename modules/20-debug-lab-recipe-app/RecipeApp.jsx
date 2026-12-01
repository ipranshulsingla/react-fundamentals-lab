import { useEffect, useState } from 'react';
import RecipeList from './RecipeList.jsx';
import SearchBar from './SearchBar.jsx';

export default function RecipeApp({ initialRecipes }) {
  const [recipes, setRecipes] = useState(initialRecipes);
  const [query, setQuery] = useState('');
  const [sorted, setSorted] = useState(false);
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    setFavoriteCount(recipes.filter((r) => r.favorite).length);
  }, []);

  function toggleFavorite(id) {
    setRecipes((rs) => rs.map((r) => (r.id === id ? { ...r, favorite: !r.favorite } : r)));
  }

  function clearFavorites() {
    setRecipes((rs) => rs.map((r) => ({ ...r, favorite: false })));
  }

  function remove(id) {
    setRecipes((rs) => rs.filter((r) => r.id !== id));
  }

  return (
    <div>
      <SearchBar onSearch={setQuery} />
      <label>
        <input type="checkbox" checked={sorted} onChange={(e) => setSorted(e.target.checked)} /> Sort A–Z
      </label>
      <button onClick={clearFavorites}>Clear favorites</button>
      <p>Favorites: {favoriteCount}</p>
      <RecipeList recipes={recipes} query={query} sorted={sorted} onToggleFavorite={toggleFavorite} onDelete={remove} />
    </div>
  );
}
