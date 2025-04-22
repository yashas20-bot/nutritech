
import { PageLayout } from "@/components/layout/PageLayout";
import { SimpleAreaChart } from "@/components/charts/SimpleAreaChart";
import { SimpleBarChart } from "@/components/charts/SimpleBarChart";
import { StatCard } from "@/components/dashboard/StatCard";
import { RecommendationCard } from "@/components/dashboard/RecommendationCard";
import { 
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger
} from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { 
  Thermometer, 
  Droplets, 
  LineChart, 
  ArrowUpRight,
  Sun,
  Wind,
  Leaf
} from "lucide-react";

export default function Dashboard() {
  return (
    <PageLayout title="Dashboard">
      <div className="space-y-6">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Soil Moisture" 
            value="68%" 
            icon={Droplets}
            trend={{ value: 12, isPositive: true }}
            subtitle="Optimal range: 60-80%"
          />
          <StatCard 
            title="Temperature" 
            value="24°C" 
            icon={Thermometer}
            trend={{ value: 3, isPositive: false }}
            subtitle="Optimal range: 20-25°C"
            variant="primary"
          />
          <StatCard 
            title="Light Intensity" 
            value="12,450 lux" 
            icon={Sun}
            trend={{ value: 5, isPositive: true }}
            subtitle="Last 24 hours"
          />
          <StatCard 
            title="Crop Health" 
            value="Good" 
            icon={Leaf}
            trend={{ value: 8, isPositive: true }}
            subtitle="Based on 5 parameters"
            variant="secondary"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="col-span-2 space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Field Monitoring</CardTitle>
                    <CardDescription>Past 7 days sensor data</CardDescription>
                  </div>
                  <Tabs defaultValue="moisture">
                    <TabsList>
                      <TabsTrigger value="moisture">Moisture</TabsTrigger>
                      <TabsTrigger value="temperature">Temperature</TabsTrigger>
                      <TabsTrigger value="ph">pH Levels</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardHeader>
              <CardContent>
                <SimpleAreaChart color="#2E7D32" />
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Crop Yield Forecast</CardTitle>
                  <CardDescription>Current growth cycle</CardDescription>
                </CardHeader>
                <CardContent>
                  <SimpleBarChart />
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Nutrient Levels</CardTitle>
                  <CardDescription>Current soil analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Nitrogen (N)</span>
                        <span className="text-sm text-muted-foreground">Good</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-primary-green h-full rounded-full" style={{ width: "75%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Phosphorus (P)</span>
                        <span className="text-sm text-amber-500">Low</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{ width: "35%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Potassium (K)</span>
                        <span className="text-sm text-muted-foreground">Good</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-primary-green h-full rounded-full" style={{ width: "65%" }}></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">pH Level</span>
                        <span className="text-sm text-muted-foreground">Optimal</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-primary-green h-full rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Recommendations */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Weather Forecast</CardTitle>
                <CardDescription>Next 5 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Sun className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Today</p>
                        <p className="text-sm text-gray-500">Sunny</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">24°C</p>
                      <p className="text-sm text-gray-500">Wind: 8 km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Sun className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Tomorrow</p>
                        <p className="text-sm text-gray-500">Partly Cloudy</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">22°C</p>
                      <p className="text-sm text-gray-500">Wind: 10 km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded-full">
                        <Droplets className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Thursday</p>
                        <p className="text-sm text-gray-500">Light Rain</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">20°C</p>
                      <p className="text-sm text-gray-500">Wind: 12 km/h</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommendations</CardTitle>
                <CardDescription>Based on current data</CardDescription>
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
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
