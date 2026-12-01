import RecipeApp from './RecipeApp.jsx';
import { RECIPES } from './recipes.js';

export default function Playground() {
  return (
    <>
      <p>Tip for bug 5: add a console.log where the search actually fires, then type quickly.</p>
      {/* Fresh copies on every mount, so bug 4 is visible each time you open this module. */}
      <RecipeApp initialRecipes={RECIPES.map((r) => ({ ...r }))} />
    </>
  );
}
