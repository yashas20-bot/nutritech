
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SimpleBarChart } from "@/components/charts/SimpleBarChart";
import { SimpleAreaChart } from "@/components/charts/SimpleAreaChart";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Brain, BarChart3, LineChart, TrendingUp, Leaf, Droplets, AlertCircle } from "lucide-react";

export default function DataAnalytics() {
  const [selectedField, setSelectedField] = useState("all");
  const [selectedTimeframe, setSelectedTimeframe] = useState("month");
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);

  const generateAIInsights = () => {
    setIsGeneratingInsights(true);
    
    // Simulate API call - this would be replaced with actual backend call
    setTimeout(() => {
      setIsGeneratingInsights(false);
      console.log("Generated AI insights");
    }, 2000);
  };

  return (
    <PageLayout title="Data Analytics">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">AI-Powered Analytics</h2>
            <p className="text-muted-foreground">
              Analyze farm data and get AI-driven recommendations
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Select
              value={selectedField}
              onValueChange={setSelectedField}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select field" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Fields</SelectItem>
                <SelectItem value="field_a">Field A</SelectItem>
                <SelectItem value="field_b">Field B</SelectItem>
                <SelectItem value="field_c">Field C</SelectItem>
                <SelectItem value="greenhouse">Greenhouse</SelectItem>
              </SelectContent>
            </Select>
            
            <Select
              value={selectedTimeframe}
              onValueChange={setSelectedTimeframe}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select timeframe" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
                <SelectItem value="quarter">Last 90 Days</SelectItem>
                <SelectItem value="year">Last 365 Days</SelectItem>
              </SelectContent>
            </Select>
            
            <Button onClick={generateAIInsights} disabled={isGeneratingInsights}>
              {isGeneratingInsights ? "Analyzing..." : "Analyze Data"}
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle>Yield Prediction</CardTitle>
                <CardDescription>AI-based forecast</CardDescription>
              </div>
              <TrendingUp className="h-5 w-5 text-primary-green" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">7.2 tons/ha</div>
              <p className="text-sm text-muted-foreground mb-4">Predicted yield at harvest</p>
              <SimpleBarChart />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle>Crop Health Score</CardTitle>
                <CardDescription>Based on 5 parameters</CardDescription>
              </div>
              <Leaf className="h-5 w-5 text-primary-green" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">86/100</div>
              <p className="text-sm text-muted-foreground mb-4">Overall health is good</p>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-1">
                <div className="bg-primary-green h-full rounded-full" style={{ width: "86%" }}></div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>0</span>
                <span>50</span>
                <span>100</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="space-y-1">
                <CardTitle>Risk Assessment</CardTitle>
                <CardDescription>Potential issues</CardDescription>
              </div>
              <AlertCircle className="h-5 w-5 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Pest Risk</span>
                  <Badge variant="outline" className="bg-green-50 text-green-800">Low</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Disease Risk</span>
                  <Badge variant="outline" className="bg-green-50 text-green-800">Low</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Drought Risk</span>
                  <Badge variant="outline" className="bg-amber-50 text-amber-800">Medium</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Nutrient Deficiency</span>
                  <Badge variant="outline" className="bg-red-50 text-red-800">High</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Advanced Analytics</CardTitle>
            <CardDescription>
              AI-powered analysis of your farm data
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="trends">
              <div className="px-6">
                <TabsList className="grid grid-cols-4 mb-4">
                  <TabsTrigger value="trends">Trends</TabsTrigger>
                  <TabsTrigger value="correlation">Correlations</TabsTrigger>
                  <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
                  <TabsTrigger value="predictions">Predictions</TabsTrigger>
                </TabsList>
              </div>
              
              <TabsContent value="trends" className="px-6">
                <div className="h-[350px]">
                  <SimpleAreaChart color="#2E7D32" />
                </div>
              </TabsContent>
              
              <TabsContent value="correlation" className="px-6">
                <div className="h-[350px] flex items-center justify-center">
                  <p className="text-muted-foreground">Correlation analysis will appear here after connecting to Supabase backend</p>
                </div>
              </TabsContent>
              
              <TabsContent value="anomalies" className="px-6">
                <div className="h-[350px] flex items-center justify-center">
                  <p className="text-muted-foreground">Anomaly detection will appear here after connecting to Supabase backend</p>
                </div>
              </TabsContent>
              
              <TabsContent value="predictions" className="px-6">
                <div className="h-[350px] flex items-center justify-center">
                  <p className="text-muted-foreground">AI predictions will appear here after connecting to Supabase backend</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <div className="flex items-center space-x-2">
              <Brain className="h-5 w-5 text-primary-green" />
              <span className="text-sm text-muted-foreground">AI analysis based on historical sensor data and environmental conditions</span>
            </div>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Smart recommendations for your crops</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-primary-green/10 rounded-lg border border-primary-green/20">
                <h3 className="font-medium text-primary-green mb-2">Nutrient Management</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Soil analysis indicates phosphorus levels are below optimal range. 
                  Consider applying 40kg/ha of phosphate fertilizer within the next 7 days 
                  for maximum effectiveness.
                </p>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" className="text-primary-green border-primary-green">
                    Apply Recommendation
                  </Button>
                </div>
              </div>
              
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-medium text-blue-700 mb-2">Irrigation Optimization</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Based on weather forecast and soil moisture trends, adjust irrigation schedule 
                  to early morning (5-7am) to reduce evaporation loss. Estimated water savings: 15-20%.
                </p>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" className="text-blue-700 border-blue-700">
                    Adjust Schedule
                  </Button>
                </div>
              </div>
              
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                <h3 className="font-medium text-amber-700 mb-2">Pest Prevention</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Current temperature and humidity conditions create favorable environment for aphid infestation.
                  Implement preventative measures such as insecticidal soap application or introducing beneficial insects.
                </p>
                <div className="flex justify-end">
                  <Button size="sm" variant="outline" className="text-amber-700 border-amber-700">
                    View Prevention Plan
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
