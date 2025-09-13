"use server";

import type { Recipe, RecipeDetail } from "./types";

// You would need to add your Spoonacular API key as an environment variable
const API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = "https://api.spoonacular.com";

export async function searchRecipesByIngredients(
  ingredients: string[],
  number = 10,
  offset = 0
): Promise<Recipe[]> {
  if (!API_KEY) {
    throw new Error("API key is not configured");
  }

  try {
    const ingredientsParam = ingredients.join(",");
    const response = await fetch(
      `${BASE_URL}/recipes/findByIngredients?ingredients=${encodeURIComponent(
        ingredientsParam
      )}&number=${number}&ranking=1&ignorePantry=false&apiKey=${API_KEY}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) {
      throw new Error(
        `API returned ${response.status}: ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error searching recipes:", error);
    throw new Error("Failed to search recipes");
  }
}

export async function getRecipeDetails(id: number): Promise<RecipeDetail> {
  if (!API_KEY) {
    throw new Error("API key is not configured");
  }

  try {
    const response = await fetch(
      `${BASE_URL}/recipes/${id}/information?includeNutrition=false&apiKey=${API_KEY}`,
      { next: { revalidate: 86400 } } // Cache for 24 hours
    );

    if (!response.ok) {
      throw new Error(
        `API returned ${response.status}: ${response.statusText}`
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    throw new Error("Failed to fetch recipe details");
  }
}
