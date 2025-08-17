// src/components/RecipeList.jsx
export default function RecipeList({ recipes, onSelect, query, setQuery, handleSearch }) {
  return (
    <div>
      {/* Search Bar */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search delicious recipes..."
          className="border-2 border-orange-400 px-4 py-3 rounded-l-full w-72 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
        <button
          onClick={handleSearch}
          className="bg-orange-500 text-white px-6 py-3 rounded-r-full font-semibold hover:bg-orange-600 transition"
        >
          Search
        </button>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <div
            key={recipe.idMeal}
            className="bg-white border rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition cursor-pointer overflow-hidden"
            onClick={() => onSelect(recipe)}
          >
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-44 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg text-orange-600">{recipe.strMeal}</h3>
              <p className="text-sm text-gray-600">
                <strong>Category:</strong> {recipe.strCategory}
              </p>
              <p className="text-sm text-gray-600">
                <strong>Cuisine:</strong> {recipe.strArea}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
