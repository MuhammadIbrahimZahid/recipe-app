import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl font-bold mb-4">Recipe Not Found</h2>
      <p className="mb-8 text-gray-600">
        We couldn't find the recipe you're looking for.
      </p>
      <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
        <Link href="/">Return to Home</Link>
      </Button>
    </div>
  );
}
