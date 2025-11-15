import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Upload } from 'lucide-react';
import IngredientInput from '../components/IngredientInput';
import { saveUserPreferences, getUserPreferences } from '../utils/localStorage';

export default function HomePage() {
  const navigate = useNavigate();
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>([]);

  useEffect(() => {
    const saved = getUserPreferences();
    if (saved) {
      setSelectedIngredients(saved.selectedIngredients || []);
      setDietaryPreferences(saved.dietaryPreferences || []);
    }
  }, []);

  const toggleDietaryPreference = (pref: string) => {
    setDietaryPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleGenerateRecipes = () => {
    saveUserPreferences({ selectedIngredients, dietaryPreferences });
    navigate('/results');
  };

  const dietaryOptions = [
    { value: 'vegetarian', label: 'Vegetarian', color: 'from-green-400 to-emerald-500' },
    { value: 'vegan', label: 'Vegan', color: 'from-lime-400 to-green-500' },
    { value: 'gluten-free', label: 'Gluten-Free', color: 'from-amber-400 to-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-orange-50 to-amber-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-rose-500 to-orange-500 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Smart Recipe Generator
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            Tell us what ingredients you have, and we'll find the perfect recipes for you
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <IngredientInput
            selectedIngredients={selectedIngredients}
            onIngredientsChange={setSelectedIngredients}
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Upload Recipe Image (Optional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-rose-400 transition-colors cursor-pointer bg-gray-50 hover:bg-rose-50">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-sm text-gray-600 mb-1">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Dietary Preferences
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {dietaryOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => toggleDietaryPreference(option.value)}
                  className={`relative px-5 py-4 rounded-xl font-semibold transition-all ${
                    dietaryPreferences.includes(option.value)
                      ? `bg-gradient-to-r ${option.color} text-white shadow-lg scale-105`
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option.label}
                  {dietaryPreferences.includes(option.value) && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                      <span className="text-green-500 text-lg">✓</span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerateRecipes}
            disabled={selectedIngredients.length === 0}
            className="w-full bg-gradient-to-r from-rose-500 to-orange-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
          >
            Generate Recipes
          </button>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            • 20+ Recipes • Multiple Cuisines
          </p>
        </div>
      </div>
    </div>
  );
}
