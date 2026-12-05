function IngredientsList(props) {
  const listIngrediants = props.ingredients.map((E) => {
    return <li key={E}>{E}</li>;
  });
  return (
    <section>
      <h2>Ingredients on hand:</h2>
      <ul className="ingredients-list" aria-live="polite">
        {listIngrediants}
      </ul>
      {props.ingredients.length > 0 && (
        <div className="get-recipe-container">
          <div>
            <h3>Ready for a recipe?</h3>
            <p>Generate a recipe from your list of ingredients.</p>
          </div>
          <button
            type="button"
            onClick={props.getRecipe}
            disabled={props.isGenerating}
          >
            {props.isGenerating ? "Generating recipe..." : "Get a recipe"}
          </button>
        </div>
      )}
    </section>
  );
}

export default IngredientsList;
