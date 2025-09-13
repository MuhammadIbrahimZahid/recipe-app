import RecipeSearch from "@/components/recipe-search";
import { Suspense } from "react";
import LoadingSpinner from "@/components/loading-spinner";

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Recipe Finder</h1>
      <p className="text-center mb-8 max-w-2xl mx-auto text-gray-600">
        Enter ingredients you have on hand, and we'll find recipes you can make.
        Separate multiple ingredients with commas.
      </p>

      <Suspense fallback={<LoadingSpinner />}>
        <RecipeSearch />
      </Suspense>
    </main>
  );
}
