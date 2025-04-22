
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import { LucideIcon } from "lucide-react";

const statCardVariants = cva(
  "flex items-start p-4 rounded-lg border shadow-sm",
  {
    variants: {
      variant: {
        default: "bg-white border-gray-200",
        primary: "bg-primary-green text-white border-primary-green/50",
        secondary: "bg-accent-lime border-accent-lime/50",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  trend,
  subtitle,
  variant = "default",
  className,
}: StatCardProps) {
  return (
    <div className={cn(statCardVariants({ variant }), className)}>
      <div className="flex-1">
        <p className={cn(
          "text-sm font-medium",
          variant === "default" ? "text-muted-foreground" : variant === "primary" ? "text-white/80" : "text-primary-green"
        )}>
          {title}
        </p>
        <div className="flex items-baseline mt-1">
          <h3 className={cn(
            "text-2xl font-bold",
            variant === "default" ? "text-foreground" : variant === "primary" ? "text-white" : "text-primary-green"
          )}>
            {value}
          </h3>
          {trend && (
            <span className={cn(
              "ml-2 text-xs font-medium",
              trend.isPositive ? "text-green-500" : "text-red-500",
              variant === "primary" && "text-white/90"
            )}>
              {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
            </span>
          )}
        </div>
        {subtitle && (
          <p className={cn(
            "mt-1 text-xs",
            variant === "default" ? "text-muted-foreground" : variant === "primary" ? "text-white/70" : "text-primary-green/70"
          )}>
            {subtitle}
          </p>
        )}
      </div>
      <div className={cn(
        "h-10 w-10 rounded-full flex items-center justify-center",
        variant === "default" ? "bg-primary-green/10 text-primary-green" : 
        variant === "primary" ? "bg-white/20 text-white" : "bg-primary-green/20 text-primary-green"
      )}>
        <Icon size={20} />
      </div>
    </div>
  );
}
