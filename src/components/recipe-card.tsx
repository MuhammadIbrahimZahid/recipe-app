import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Recipe } from "@/lib/types";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/recipe/${recipe.id}`}>
        <div className="aspect-video relative overflow-hidden">
          <Image
            src={recipe.image || "/placeholder.svg?height=200&width=300"}
            alt={recipe.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <CardHeader className="pb-2">
          <h3 className="font-semibold text-lg line-clamp-2">{recipe.title}</h3>
        </CardHeader>
        <CardContent className="pb-2">
          <div className="flex items-center text-sm text-gray-600 space-x-4">
            <div>
              <span className="font-medium text-emerald-600">
                {recipe.usedIngredientCount}
              </span>{" "}
              used
            </div>
            <div>
              <span className="font-medium text-amber-600">
                {recipe.missedIngredientCount}
              </span>{" "}
              missing
            </div>
          </div>
        </CardContent>
        <CardFooter className="pt-0">
          <div className="flex items-center text-sm text-gray-500">
            <span className="flex items-center">{recipe.likes} likes</span>
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
}
