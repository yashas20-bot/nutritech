
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface RecommendationCardProps {
  title: string;
  description: string;
  action?: string;
  priority?: "low" | "medium" | "high";
  className?: string;
}

export function RecommendationCard({
  title,
  description,
  action = "Apply",
  priority = "medium",
  className,
}: RecommendationCardProps) {
  const priorityStyles = {
    low: "border-l-blue-500",
    medium: "border-l-yellow-500",
    high: "border-l-red-500",
  };

  const priorityBadgeStyles = {
    low: "bg-blue-100 text-blue-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };

  return (
    <div 
      className={cn(
        "p-4 bg-white shadow-sm rounded-lg border-l-4",
        priorityStyles[priority],
        className
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-medium text-gray-900">{title}</h3>
        <span className={cn(
          "px-2 py-0.5 text-xs font-medium rounded",
          priorityBadgeStyles[priority]
        )}>
          {priority.charAt(0).toUpperCase() + priority.slice(1)}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <div className="flex justify-end">
        <Button size="sm" variant="outline" className="mr-2">
          Ignore
        </Button>
        <Button size="sm">{action}</Button>
      </div>
    </div>
  );
}
