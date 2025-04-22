
import React, { useState, useEffect } from "react";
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
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/auth/AuthProvider";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  action?: string;
  created_at: string;
}

interface AIRecommendationPanelProps {
  className?: string;
}

export function AIRecommendationPanel({ className }: AIRecommendationPanelProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const { toast } = useToast();
  const { user } = useAuth();
  
  // Fetch recommendations on mount
  useEffect(() => {
    if (user) {
      fetchRecommendations();
    }
  }, [user]);

  // Set up auto-refresh interval
  useEffect(() => {
    let interval: number | undefined;
    
    if (autoRefresh && user) {
      interval = window.setInterval(() => {
        fetchRecommendations(false); // silent refresh
      }, 60000); // refresh every minute
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoRefresh, user]);

  const fetchRecommendations = async (showLoading = true) => {
    if (showLoading) setIsRefreshing(true);
    
    try {
      // For now, we'll use a fallback set of recommendations if the table doesn't exist yet
      const { data, error } = await supabase
        .from('recommendations')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5);
      
      if (error) {
        console.error('Error fetching recommendations:', error);
        // If table doesn't exist yet, use fallback data
        setRecommendations(getFallbackRecommendations());
      } else if (data && data.length > 0) {
        setRecommendations(data as Recommendation[]);
      } else {
        // No data found, use fallback
        setRecommendations(getFallbackRecommendations());
      }
      
      if (showLoading) {
        toast({
          title: "Recommendations updated",
          description: "Latest AI insights are now available",
        });
      }
    } catch (error) {
      console.error('Error in fetchRecommendations:', error);
      setRecommendations(getFallbackRecommendations());
    } finally {
      if (showLoading) setIsRefreshing(false);
    }
  };

  // Fallback recommendations for demo purposes
  const getFallbackRecommendations = (): Recommendation[] => [
    {
      id: "1",
      title: "Increase Phosphorus",
      description: "Soil analysis shows low phosphorus levels. Consider applying phosphate fertilizer.",
      priority: "high",
      created_at: new Date().toISOString()
    },
    {
      id: "2",
      title: "Adjust Irrigation Schedule",
      description: "Based on weather forecast, reduce watering frequency for the next 3 days.",
      priority: "medium",
      action: "Adjust",
      created_at: new Date().toISOString()
    },
    {
      id: "3",
      title: "Pest Monitoring",
      description: "Recent temperature changes may increase aphid activity. Monitor crop leaves.",
      priority: "low",
      action: "View Details",
      created_at: new Date().toISOString()
    },
    {
      id: "4",
      title: "Optimal Harvest Time",
      description: "AI analysis suggests optimal harvest window in 7-10 days for maximum yield.",
      priority: "medium",
      action: "Plan Harvest",
      created_at: new Date().toISOString()
    }
  ];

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
            onClick={() => fetchRecommendations()}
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
          {!user ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">Please log in to view your AI recommendations</p>
              <Button onClick={() => window.location.href = '/login'}>Log In</Button>
            </div>
          ) : recommendations.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No recommendations available</p>
            </div>
          ) : (
            recommendations.map((rec) => (
              <RecommendationCard
                key={rec.id}
                title={rec.title}
                description={rec.description}
                priority={rec.priority}
                action={rec.action}
              />
            ))
          )}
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
            disabled={!user}
          />
          <Label htmlFor="auto-refresh" className="text-sm">Auto-refresh</Label>
        </div>
      </CardFooter>
    </Card>
  );
}
