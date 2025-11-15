import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ResultsPage from './pages/ResultsPage';
import RecipeDetailsPage from './pages/RecipeDetailsPage';
import SavedRecipesPage from './pages/SavedRecipesPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/recipe/:id" element={<RecipeDetailsPage />} />
          <Route path="/saved" element={<SavedRecipesPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
