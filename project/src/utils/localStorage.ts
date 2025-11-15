interface UserPreferences {
  selectedIngredients: string[];
  dietaryPreferences: string[];
}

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

export const saveUserPreferences = (preferences: UserPreferences) => {
  localStorage.setItem('userPreferences', JSON.stringify(preferences));
};

export const getUserPreferences = (): UserPreferences | null => {
  const data = localStorage.getItem('userPreferences');
  return data ? JSON.parse(data) : null;
};

export const saveRecipe = (recipe: Recipe) => {
  const saved = getSavedRecipes();
  if (!saved.find((r) => r.id === recipe.id)) {
    saved.push(recipe);
    localStorage.setItem('savedRecipes', JSON.stringify(saved));
  }
};

export const removeSavedRecipe = (recipeId: number) => {
  const saved = getSavedRecipes();
  const filtered = saved.filter((r) => r.id !== recipeId);
  localStorage.setItem('savedRecipes', JSON.stringify(filtered));
};

export const getSavedRecipes = (): Recipe[] => {
  const data = localStorage.getItem('savedRecipes');
  return data ? JSON.parse(data) : [];
};

export const isRecipeSaved = (recipeId: number): boolean => {
  const saved = getSavedRecipes();
  return saved.some((r) => r.id === recipeId);
};

export const saveRating = (recipeId: number, rating: number) => {
  const ratings = getRatings();
  ratings[recipeId] = rating;
  localStorage.setItem('recipeRatings', JSON.stringify(ratings));
};

export const getRating = (recipeId: number): number => {
  const ratings = getRatings();
  return ratings[recipeId] || 0;
};

export const getRatings = (): { [key: number]: number } => {
  const data = localStorage.getItem('recipeRatings');
  return data ? JSON.parse(data) : {};
};
