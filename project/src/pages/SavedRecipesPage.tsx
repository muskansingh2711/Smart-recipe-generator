import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import { getSavedRecipes } from '../utils/localStorage';
import { BookmarkX } from 'lucide-react';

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

export default function SavedRecipesPage() {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    loadSavedRecipes();
  }, []);

  const loadSavedRecipes = () => {
    const recipes = getSavedRecipes();
    setSavedRecipes(recipes);
  };

  useEffect(() => {
    const handleStorageChange = () => {
      loadSavedRecipes();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('saved-recipes-updated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('saved-recipes-updated', handleStorageChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Saved Recipes
          </h1>
          <p className="text-gray-600">
            {savedRecipes.length > 0
              ? `You have ${savedRecipes.length} saved recipe${savedRecipes.length !== 1 ? 's' : ''}`
              : 'No saved recipes yet'}
          </p>
        </div>

        {savedRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {savedRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <BookmarkX className="w-20 h-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No saved recipes</h3>
              <p className="text-gray-600 mb-6">
                Start exploring recipes and save your favorites to see them here
              </p>
              <a
                href="/results"
                className="inline-block bg-gradient-to-r from-rose-500 to-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                Discover Recipes
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
