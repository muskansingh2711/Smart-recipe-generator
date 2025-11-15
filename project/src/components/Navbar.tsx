import { Link, useLocation } from 'react-router-dom';
import { ChefHat, Home, Search, Bookmark } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-rose-400 to-orange-400 p-2 rounded-xl group-hover:scale-110 transition-transform">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
              RecipeAI
            </span>
          </Link>

          <div className="flex items-center space-x-1 sm:space-x-2">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-3 sm:px-4 py-2 rounded-lg transition-all ${
                isActive('/')
                  ? 'bg-rose-100 text-rose-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Home</span>
            </Link>

            <Link
              to="/results"
              className={`flex items-center space-x-1 px-3 sm:px-4 py-2 rounded-lg transition-all ${
                isActive('/results')
                  ? 'bg-rose-100 text-rose-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Search className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Results</span>
            </Link>

            <Link
              to="/saved"
              className={`flex items-center space-x-1 px-3 sm:px-4 py-2 rounded-lg transition-all ${
                isActive('/saved')
                  ? 'bg-rose-100 text-rose-600'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Bookmark className="w-5 h-5" />
              <span className="hidden sm:inline text-sm font-medium">Saved</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
