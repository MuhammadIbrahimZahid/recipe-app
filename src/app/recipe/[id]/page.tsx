import { getRecipeDetails } from "@/lib/recipe-actions";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { notFound } from "next/navigation";

export default async function RecipeDetailPage({
  params,
}: {
  params: { id: string };
}) {
  try {
    const recipeId = Number.parseInt(params.id);
    const recipe = await getRecipeDetails(recipeId);

    if (!recipe) {
      notFound();
    }

    return (
      <main className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center mb-6 text-emerald-600 hover:text-emerald-700"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to search
        </Link>

        <div className="grid md:grid-cols-[2fr_1fr] gap-8">
          <div>
            <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>

            <div className="relative aspect-video mb-6 rounded-lg overflow-hidden">
              <Image
                src={recipe.image || "/placeholder.svg?height=400&width=600"}
                alt={recipe.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center">
                <Clock className="mr-2 h-5 w-5 text-emerald-600" />
                <span>{recipe.readyInMinutes} minutes</span>
              </div>
              <div className="flex items-center">
                <Users className="mr-2 h-5 w-5 text-emerald-600" />
                <span>{recipe.servings} servings</span>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Instructions</h2>
              {recipe.analyzedInstructions &&
              recipe.analyzedInstructions.length > 0 ? (
                <ol className="list-decimal pl-5 space-y-4">
                  {recipe.analyzedInstructions[0].steps.map((step) => (
                    <li key={step.number} className="pl-2">
                      {step.step}
                    </li>
                  ))}
                </ol>
              ) : recipe.instructions ? (
                <div
                  dangerouslySetInnerHTML={{ __html: recipe.instructions }}
                />
              ) : (
                <p>No instructions available for this recipe.</p>
              )}
            </div>

            {recipe.summary && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Summary</h2>
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: recipe.summary }}
                />
              </div>
            )}
          </div>

          <div>
            <Card className="p-6 sticky top-4">
              <h2 className="text-xl font-semibold mb-4">Ingredients</h2>
              <ul className="space-y-2">
                {recipe.extendedIngredients.map((ingredient) => (
                  <li key={ingredient.id} className="flex items-start">
                    <span className="block h-2 w-2 mt-2 mr-2 rounded-full bg-emerald-600"></span>
                    <span>{ingredient.original}</span>
                  </li>
                ))}
              </ul>

              {recipe.sourceUrl && (
                <div className="mt-6">
                  <Button
                    asChild
                    className="w-full bg-emerald-600 hover:bg-emerald-700"
                  >
                    <a
                      href={recipe.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Original Recipe
                    </a>
                  </Button>
                </div>
              )}
            </Card>
          </div>
        </div>
      </main>
    );
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    notFound();
  }
}
