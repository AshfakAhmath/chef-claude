import React from "react";
import IngredientsList from "./IngredientsList";
import ClaudeRecipe from "./ClaudeRecipe";
import { getRecipeFromGemini } from "../../ai.js";

function Main() {
  const [ingredients, setIngredients] = React.useState([]);
  const [recipe, setRecipe] = React.useState("");
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [error, setError] = React.useState("");
  const recipeSection = React.useRef(null);

  React.useEffect(() => {
    if (recipe && recipeSection.current != null) {
      recipeSection.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [recipe]);

  async function getRecipe() {
    setIsGenerating(true);
    setError("");
    setRecipe("");

    try {
      const recipeMarkdown = await getRecipeFromGemini(ingredients);
      if (!recipeMarkdown?.trim()) {
        throw new Error("The recipe service returned an empty response.");
      }
      setRecipe(recipeMarkdown);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "An unexpected error occurred. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function handleSubmit(formData) {
    const newIngredient = formData.get("ingredient");
    if (typeof newIngredient !== "string" || !newIngredient.trim()) return;
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient.trim()]);
  }
  return (
    <main>
      <form action={handleSubmit} className="add-ingredient-form">
        <input
          type="text"
          aria-label="Add ingredient"
          placeholder="e.g. oregano"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientsList
          getRecipe={getRecipe}
          ingredients={ingredients}
          isGenerating={isGenerating}
        />
      )}
      {error && <p role="alert">Could not generate a recipe: {error}</p>}
      {recipe && (
        <div ref={recipeSection}>
          <ClaudeRecipe recipe={recipe} />
        </div>
      )}
    </main>
  );
}

export default Main;
