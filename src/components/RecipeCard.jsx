function RecipeCard({ recipe, onSelect }) {
  return (
    <div
      className="bg-white border rounded-lg shadow hover:scale-105 transition cursor-pointer"
      onClick={() => onSelect(recipe)}
    >
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-40 object-cover rounded-t-lg"
      />
      <div className="p-3">
        <h3 className="font-semibold">{recipe.strMeal}</h3>
        <p className="text-sm text-gray-600">
          <strong>Category:</strong> {recipe.strCategory}
        </p>
        <p className="text-sm text-gray-600">
          <strong>Cuisine:</strong> {recipe.strArea}
        </p>
      </div>
    </div>
  );
}

export default RecipeCard;
