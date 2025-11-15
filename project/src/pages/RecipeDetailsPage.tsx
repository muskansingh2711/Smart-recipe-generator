import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Flame, Activity, Bookmark, BookmarkCheck, Star } from 'lucide-react';
import recipesData from '../data/recipes.json';
import { saveRecipe, removeSavedRecipe, isRecipeSaved, saveRating, getRating } from '../utils/localStorage';

interface Recipe {
  id: number;
  name: string;
  image: string;
  ingredients: string[];
  steps: string[];
  dietary: string[];
  difficulty: string;
  cuisine: string;
  cookingTime: number;
  calories: number;
  protein: number;
}

export default function RecipeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [saved, setSaved] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const recipeId = Number(id);
    const found = recipesData.find((r) => r.id === recipeId);
    if (found) {
      setRecipe(found as Recipe);
      setSaved(isRecipeSaved(recipeId));
      setRating(getRating(recipeId));
    }
  }, [id]);

  const handleSaveToggle = () => {
    if (!recipe) return;

    if (saved) {
      removeSavedRecipe(recipe.id);
      setSaved(false);
    } else {
      saveRecipe(recipe);
      setSaved(true);
    }
  };

  const handleRating = (stars: number) => {
    if (!recipe) return;
    setRating(stars);
    saveRating(recipe.id, stars);
  };

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Recipe not found</h2>
          <button
            onClick={() => navigate('/results')}
            className="text-rose-500 hover:underline"
          >
            Back to Results
          </button>
        </div>
      </div>
    );
  }

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-rose-500 transition-colors mb-6 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back</span>
        </button>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="relative h-64 sm:h-80 lg:h-96">
            <img
              src={recipe.image}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2">
                {recipe.name}
              </h1>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-800">
                  {recipe.cuisine}
                </span>
                <span
                  className={`px-3 py-1 backdrop-blur-sm rounded-full text-sm font-semibold ${
                    difficultyColors[recipe.difficulty as keyof typeof difficultyColors]
                  }`}
                >
                  {recipe.difficulty}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-gray-700">
                  <Clock className="w-5 h-5 text-rose-500" />
                  <span className="font-semibold">{recipe.cookingTime} min</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <span className="font-semibold">{recipe.calories} cal</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <Activity className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">{recipe.protein}g protein</span>
                </div>
              </div>

              <button
                onClick={handleSaveToggle}
                className={`p-3 rounded-xl transition-all ${
                  saved
                    ? 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {saved ? <BookmarkCheck className="w-6 h-6" /> : <Bookmark className="w-6 h-6" />}
              </button>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Rate this Recipe</h2>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => handleRating(star)}
                    className="focus:outline-none hover:scale-110 transition-transform"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        star <= rating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </button>
                ))}
                {rating > 0 && (
                  <span className="ml-2 text-gray-600 font-medium">
                    {rating} out of 5
                  </span>
                )}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recipe.ingredients.map((ingredient, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 bg-gradient-to-r from-rose-50 to-orange-50 px-4 py-3 rounded-xl"
                  >
                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                    <span className="text-gray-700 capitalize">{ingredient}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Instructions</h2>
              <div className="space-y-4">
                {recipe.steps.map((step, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-rose-500 to-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Dietary Information</h2>
              <div className="flex flex-wrap gap-2">
                {recipe.dietary.map((diet, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold capitalize"
                  >
                    {diet}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
