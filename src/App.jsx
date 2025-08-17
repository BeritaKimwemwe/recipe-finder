// src/App.jsx
import { useState } from "react";
import HomePage from "./components/HomePage";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";

function App() {
  const [page, setPage] = useState("home");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [query, setQuery] = useState("");

  const handleSearch = async () => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    setRecipes(data.meals || []);
    setPage("list");
  };

  if (page === "home") {
    return <HomePage onStart={() => setPage("list")} />;
  }

  if (page === "detail" && selectedRecipe) {
    return <RecipeDetail recipe={selectedRecipe} onBack={() => setPage("list")} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-100 via-yellow-50 to-pink-100 p-6">
      <h1 className="text-4xl font-bold text-center text-orange-600 mb-8 drop-shadow">
        🍲 Recipe Finder
      </h1>
      <RecipeList
        recipes={recipes}
        onSelect={(recipe) => {
          setSelectedRecipe(recipe);
          setPage("detail");
        }}
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
      />
    </div>
  );
}

export default App;
