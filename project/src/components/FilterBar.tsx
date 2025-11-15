import { Filter } from 'lucide-react';

interface FilterBarProps {
  filters: {
    difficulty: string;
    maxCookingTime: number;
    cuisine: string;
    dietary: string;
  };
  onFilterChange: (filters: any) => void;
}

export default function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  const cuisines = ['All', 'Indian', 'Italian', 'Chinese', 'Thai', 'Mexican', 'Japanese', 'Greek', 'Continental', 'American', 'French', 'Korean', 'Middle Eastern', 'British', 'Russian'];
  const difficulties = ['All', 'easy', 'medium', 'hard'];
  const dietaryOptions = ['All', 'vegetarian', 'vegan', 'gluten-free', 'non-vegetarian'];

  return (
    <div className="sticky top-16 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center space-x-2 mb-3">
          <Filter className="w-5 h-5 text-rose-500" />
          <h3 className="font-bold text-gray-800">Filter Recipes</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Difficulty
            </label>
            <select
              value={filters.difficulty}
              onChange={(e) => onFilterChange({ ...filters, difficulty: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white text-sm"
            >
              {difficulties.map((diff) => (
                <option key={diff} value={diff}>
                  {diff.charAt(0).toUpperCase() + diff.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Max Cooking Time
            </label>
            <select
              value={filters.maxCookingTime}
              onChange={(e) => onFilterChange({ ...filters, maxCookingTime: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white text-sm"
            >
              <option value={999}>Any Time</option>
              <option value={20}>Under 20 min</option>
              <option value={30}>Under 30 min</option>
              <option value={45}>Under 45 min</option>
              <option value={60}>Under 60 min</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Cuisine
            </label>
            <select
              value={filters.cuisine}
              onChange={(e) => onFilterChange({ ...filters, cuisine: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white text-sm"
            >
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Dietary Preference
            </label>
            <select
              value={filters.dietary}
              onChange={(e) => onFilterChange({ ...filters, dietary: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 bg-white text-sm"
            >
              {dietaryOptions.map((diet) => (
                <option key={diet} value={diet}>
                  {diet.charAt(0).toUpperCase() + diet.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
