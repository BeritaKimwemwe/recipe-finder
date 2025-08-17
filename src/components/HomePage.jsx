// src/components/HomePage.jsx
export default function HomePage({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-orange-100 via-yellow-50 to-pink-100 text-center p-8">
      <h1 className="text-5xl font-extrabold text-orange-600 drop-shadow mb-6">
        🍲 Recipe Finder
      </h1>
      <p className="text-lg text-gray-700 mb-8 max-w-xl">
        Discover delicious meals from around the world. Search for recipes,
        explore ingredients, and cook something amazing today!
      </p>
      <button
        onClick={onStart}
        className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-orange-600 transition"
      >
        Start Searching →
      </button>
    </div>
  );
}
