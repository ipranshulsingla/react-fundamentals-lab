import RecipeCard from './RecipeCard.jsx';

const byTitle = (a, b) => a.title.localeCompare(b.title);

export default function RecipeList({ recipes, query, sorted, onToggleFavorite, onDelete }) {
  const ordered = sorted ? recipes.sort(byTitle) : recipes;
  const visible = ordered.filter((r) => r.title.toLowerCase().includes(query.toLowerCase()));

  if (visible.length === 0) return <p>No recipes found</p>;

  return (
    <ul>
      {visible.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onToggleFavorite={onToggleFavorite} onDelete={onDelete} />
      ))}
    </ul>
  );
}
