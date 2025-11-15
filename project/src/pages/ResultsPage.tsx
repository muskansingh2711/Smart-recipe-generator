import { useState, useEffect } from 'react';
import RecipeCard from '../components/RecipeCard';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';
import { getUserPreferences } from '../utils/localStorage';
import recipesData from '../data/recipes.json';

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
  matchScore?: number;
}

export default function ResultsPage() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [filteredRecipes, setFilteredRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    difficulty: 'All',
    maxCookingTime: 999,
    cuisine: 'All',
    dietary: 'All',
  });

  useEffect(() => {
    const preferences = getUserPreferences();
    const selectedIngredients = preferences?.selectedIngredients || [];
    const dietaryPrefs = preferences?.dietaryPreferences || [];

    setLoading(true);

    setTimeout(() => {
      const recipesWithScores = recipesData.map((recipe) => {
        const matchedIngredients = recipe.ingredients.filter((ingredient) =>
          selectedIngredients.some((selected) =>
            ingredient.toLowerCase().includes(selected.toLowerCase()) ||
            selected.toLowerCase().includes(ingredient.toLowerCase())
          )
        );

        let matchScore = selectedIngredients.length > 0
          ? matchedIngredients.length / selectedIngredients.length
          : 1;

        if (dietaryPrefs.length > 0) {
          const hasDietaryMatch = dietaryPrefs.some((pref) => recipe.dietary.includes(pref));
          if (!hasDietaryMatch) {
            matchScore *= 0.5;
          }
        }

        return {
          ...recipe,
          matchScore: Math.min(matchScore, 1),
        };
      });

      const sorted = recipesWithScores.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
      setRecipes(sorted);
      setFilteredRecipes(sorted);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    let filtered = [...recipes];

    if (filters.difficulty !== 'All') {
      filtered = filtered.filter((r) => r.difficulty === filters.difficulty);
    }

    if (filters.maxCookingTime !== 999) {
      filtered = filtered.filter((r) => r.cookingTime <= filters.maxCookingTime);
    }

    if (filters.cuisine !== 'All') {
      filtered = filtered.filter((r) => r.cuisine === filters.cuisine);
    }

    if (filters.dietary !== 'All') {
      filtered = filtered.filter((r) => r.dietary.includes(filters.dietary));
    }

    setFilteredRecipes(filtered);
  }, [filters, recipes]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <FilterBar filters={filters} onFilterChange={setFilters} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Recipe Suggestions
          </h1>
          <p className="text-gray-600">
            Found {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''} matching your preferences
          </p>
        </div>

        {loading ? (
          <Loader />
        ) : filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-lg p-12 max-w-md mx-auto">
              <div className="text-6xl mb-4">🍳</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">No recipes found</h3>
              <p className="text-gray-600">
                Try adjusting your filters or selecting different ingredients
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
