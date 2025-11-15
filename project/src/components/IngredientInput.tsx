import { useState, useRef, useEffect } from 'react';
import { X, Plus, ChevronDown } from 'lucide-react';

interface IngredientInputProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
}

const availableIngredients = [
  'chicken', 'beef', 'pork', 'shrimp', 'fish', 'egg', 'paneer',
  'tomato', 'onion', 'garlic', 'ginger', 'potato', 'carrot', 'cucumber',
  'bell pepper', 'broccoli', 'mushroom', 'spinach', 'lettuce', 'kale',
  'rice', 'pasta', 'noodles', 'bread', 'tortillas',
  'cheese', 'butter', 'cream', 'yogurt', 'milk',
  'olive oil', 'soy sauce', 'lemon', 'lime', 'vinegar',
  'chickpeas', 'beans', 'lentils', 'quinoa', 'tofu',
  'basil', 'cilantro', 'parsley', 'mint', 'thyme'
];

export default function IngredientInput({ selectedIngredients, onIngredientsChange }: IngredientInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredIngredients = availableIngredients.filter(
    (ingredient) =>
      ingredient.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedIngredients.includes(ingredient)
  );

  const addIngredient = (ingredient: string) => {
    if (!selectedIngredients.includes(ingredient)) {
      onIngredientsChange([...selectedIngredients, ingredient]);
    }
    setSearchTerm('');
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(selectedIngredients.filter((i) => i !== ingredient));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        Select Ingredients
      </label>

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full bg-white border-2 border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between hover:border-rose-300 transition-colors"
        >
          <span className="text-gray-600">
            {selectedIngredients.length > 0
              ? `${selectedIngredients.length} ingredient(s) selected`
              : 'Choose ingredients you have'}
          </span>
          <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-xl max-h-64 overflow-hidden">
            <div className="p-3 border-b border-gray-200">
              <input
                type="text"
                placeholder="Search ingredients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>

            <div className="max-h-48 overflow-y-auto">
              {filteredIngredients.length > 0 ? (
                filteredIngredients.map((ingredient) => (
                  <button
                    key={ingredient}
                    type="button"
                    onClick={() => addIngredient(ingredient)}
                    className="w-full px-4 py-2.5 text-left hover:bg-rose-50 transition-colors flex items-center justify-between group"
                  >
                    <span className="text-gray-700 capitalize">{ingredient}</span>
                    <Plus className="w-4 h-4 text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))
              ) : (
                <div className="px-4 py-6 text-center text-gray-500">No ingredients found</div>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedIngredients.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedIngredients.map((ingredient) => (
            <span
              key={ingredient}
              className="inline-flex items-center space-x-1 bg-gradient-to-r from-rose-100 to-orange-100 text-rose-700 px-3 py-1.5 rounded-full text-sm font-medium"
            >
              <span className="capitalize">{ingredient}</span>
              <button
                type="button"
                onClick={() => removeIngredient(ingredient)}
                className="hover:bg-rose-200 rounded-full p-0.5 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
