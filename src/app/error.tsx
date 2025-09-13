"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl font-bold mb-4">Something went wrong!</h2>
      <p className="mb-8 text-gray-600">
        We encountered an error while trying to process your request.
      </p>
      <Button onClick={reset} className="bg-emerald-600 hover:bg-emerald-700">
        Try again
      </Button>
    </div>
  );
}
