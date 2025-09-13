"use client";

import type React from "react";

import { useState } from "react";
import { searchRecipesByIngredients } from "@/lib/recipe-actions";
import RecipeList from "./recipe-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Recipe } from "@/lib/types";
import LoadingSpinner from "./loading-spinner";

export default function RecipeSearch() {
  const [ingredients, setIngredients] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [searched, setSearched] = useState(false);
  const resultsPerPage = 10;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!ingredients.trim()) {
      setError("Please enter at least one ingredient");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const ingredientList = ingredients
        .split(",")
        .map((i) => i.trim())
        .filter((i) => i.length > 0);

      const offset = (currentPage - 1) * resultsPerPage;
      const data = await searchRecipesByIngredients(
        ingredientList,
        resultsPerPage,
        offset
      );

      setRecipes(data);
      setTotalResults(data.length > 0 ? data.length + offset : 0); // Approximation since API doesn't return total
      setSearched(true);
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    window.scrollTo(0, 0);

    // Re-fetch with new page if we've already searched
    if (searched) {
      handleSearch(new Event("submit") as any);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="text"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="Enter ingredients (e.g. chicken, rice, onions)"
            className="flex-grow"
          />
          <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">
            Find Recipes
          </Button>
        </div>
        {error && <p className="text-red-500 mt-2">{error}</p>}
      </form>

      {loading ? (
        <div className="flex justify-center my-12">
          <LoadingSpinner />
        </div>
      ) : searched && recipes.length === 0 ? (
        <div className="text-center p-8 bg-gray-50 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">No recipes found</h3>
          <p>Try different ingredients or check your spelling</p>
        </div>
      ) : (
        recipes.length > 0 && (
          <RecipeList
            recipes={recipes}
            currentPage={currentPage}
            totalResults={totalResults}
            resultsPerPage={resultsPerPage}
            onPageChange={handlePageChange}
          />
        )
      )}
    </div>
  );
}
