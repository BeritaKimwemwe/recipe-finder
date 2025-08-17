// src/components/RecipeDetail.jsx
export default function RecipeDetail({ recipe, onBack }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push(
        `${recipe[`strIngredient${i}`]} - ${recipe[`strMeasure${i}`]}`
      );
    }
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200"
      >
        ← Back
      </button>
      <h2 className="text-3xl font-bold mb-4 text-orange-700">{recipe.strMeal}</h2>
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-72 rounded-xl mb-6 mx-auto shadow-md"
      />
      <h3 className="text-xl font-semibold mb-2">🥕 Ingredients</h3>
      <ul className="list-disc ml-5 mb-6 text-gray-700 space-y-1">
        {ingredients.map((ing, index) => (
          <li key={index}>{ing}</li>
        ))}
      </ul>
      <h3 className="text-xl font-semibold mb-2">👨‍🍳 Instructions</h3>
      <p className="text-gray-700 leading-relaxed mb-6">{recipe.strInstructions}</p>
      {recipe.strYoutube && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">🎥 Video Tutorial</h3>
          <iframe
            width="100%"
            height="315"
            src={`https://www.youtube.com/embed/${recipe.strYoutube.split("v=")[1]}`}
            className="rounded-lg shadow"
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
}
