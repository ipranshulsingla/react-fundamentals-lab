import { useState } from 'react';

export default function RecipeCard({ recipe, onToggleFavorite, onDelete }) {
  const [isFavorite, setIsFavorite] = useState(recipe.favorite);

  function handleStar() {
    setIsFavorite(!isFavorite);
    onToggleFavorite(recipe.id);
  }

  return (
    <li>
      <span>{recipe.title}</span>
      <button aria-label={`Favorite ${recipe.title}`} aria-pressed={isFavorite} onClick={handleStar}>
        {isFavorite ? '★' : '☆'}
      </button>
      <button onClick={onDelete(recipe.id)}>Delete</button>
    </li>
  );
}
