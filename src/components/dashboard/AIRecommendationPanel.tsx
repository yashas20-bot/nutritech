
import React, { useState } from "react";
import { 
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { RecommendationCard } from "@/components/dashboard/RecommendationCard";
import { Button } from "@/components/ui/button";
import { Loader2, RefreshCw, Settings2 } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface AIRecommendationPanelProps {
  className?: string;
}

export function AIRecommendationPanel({ className }: AIRecommendationPanelProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  
  // This function would call the backend AI recommendation system
  // when connected to Supabase
  const refreshRecommendations = () => {
    setIsRefreshing(true);
    
    // Simulate API call - this would be replaced with actual backend call
    setTimeout(() => {
      setIsRefreshing(false);
      console.log("Refreshed AI recommendations");
    }, 1500);
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>AI Recommendations</CardTitle>
            <CardDescription>Smart analysis based on your data</CardDescription>
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={refreshRecommendations}
            disabled={isRefreshing}
          >
            {isRefreshing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <RecommendationCard
            title="Increase Phosphorus"
            description="Soil analysis shows low phosphorus levels. Consider applying phosphate fertilizer."
            priority="high"
          />
          <RecommendationCard
            title="Adjust Irrigation Schedule"
            description="Based on weather forecast, reduce watering frequency for the next 3 days."
            priority="medium"
            action="Adjust"
          />
          <RecommendationCard
            title="Pest Monitoring"
            description="Recent temperature changes may increase aphid activity. Monitor crop leaves."
            priority="low"
            action="View Details"
          />
          <RecommendationCard
            title="Optimal Harvest Time"
            description="AI analysis suggests optimal harvest window in 7-10 days for maximum yield."
            priority="medium"
            action="Plan Harvest"
          />
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t pt-4">
        <div className="flex items-center space-x-2">
          <Settings2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">AI Recommendation Settings</span>
        </div>
        <div className="flex items-center space-x-2">
          <Switch 
            id="auto-refresh" 
            checked={autoRefresh}
            onCheckedChange={setAutoRefresh}
          />
          <Label htmlFor="auto-refresh" className="text-sm">Auto-refresh</Label>
        </div>
      </CardFooter>
    </Card>
  );
}
