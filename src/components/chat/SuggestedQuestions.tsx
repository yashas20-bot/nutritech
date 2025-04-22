
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

interface SuggestedQuestionsProps {
  onQuestionClick: (question: string) => void;
}

export function SuggestedQuestions({ onQuestionClick }: SuggestedQuestionsProps) {
  return (
    <div className="bg-muted/50 rounded-lg p-4">
      <h3 className="font-medium flex items-center mb-2">
        <Leaf className="h-4 w-4 mr-2 text-primary-green" />
        Suggested Questions
      </h3>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            onQuestionClick("What's the optimal soil moisture for wheat?")
          }
        >
          Optimal soil moisture for wheat?
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onQuestionClick("When should I apply fertilizer?")}
        >
          When to apply fertilizer?
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            onQuestionClick("How do I identify nutrient deficiencies?")
          }
        >
          Identify nutrient deficiencies
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            onQuestionClick("How can I diagnose crop diseases from images?")
          }
        >
          Diagnose crop diseases
        </Button>
      </div>
    </div>
  );
}
