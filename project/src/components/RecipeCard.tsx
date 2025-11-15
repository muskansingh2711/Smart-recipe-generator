import { Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Recipe {
  id: number;
  name: string;
  image: string;
  difficulty: string;
  cookingTime: number;
  cuisine: string;
  matchScore?: number;
}

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700',
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden h-48 sm:h-56">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {recipe.matchScore !== undefined && (
          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center space-x-1 shadow-lg">
            <TrendingUp className="w-4 h-4 text-rose-500" />
            <span className="text-sm font-bold text-gray-800">{Math.round(recipe.matchScore * 100)}%</span>
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-rose-500 transition-colors">
          {recipe.name}
        </h3>

        <p className="text-sm text-gray-500 mb-3">{recipe.cuisine}</p>

        <div className="flex items-center space-x-2 mb-4 flex-wrap gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              difficultyColors[recipe.difficulty as keyof typeof difficultyColors]
            }`}
          >
            {recipe.difficulty}
          </span>
          <span className="flex items-center space-x-1 text-gray-600 text-sm">
            <Clock className="w-4 h-4" />
            <span>{recipe.cookingTime} min</span>
          </span>
        </div>

        <Link
          to={`/recipe/${recipe.id}`}
          className="block w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white text-center py-2.5 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all"
        >
          View Recipe
        </Link>
      </div>
    </div>
  );
}
