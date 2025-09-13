import RecipeCard from "./recipe-card";
import Pagination from "./pagination";
import type { Recipe } from "@/lib/types";

interface RecipeListProps {
  recipes: Recipe[];
  currentPage: number;
  totalResults: number;
  resultsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function RecipeList({
  recipes,
  currentPage,
  totalResults,
  resultsPerPage,
  onPageChange,
}: RecipeListProps) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Results</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalResults={totalResults}
        resultsPerPage={resultsPerPage}
        onPageChange={onPageChange}
      />
    </div>
  );
}
