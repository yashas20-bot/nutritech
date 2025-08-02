import { PageLayout } from "@/components/layout/PageLayout";
import { AIRecommendationPanel } from "@/components/dashboard/AIRecommendationPanel";
import { StatCard } from "@/components/dashboard/StatCard";
import { SimpleAreaChart } from "@/components/charts/SimpleAreaChart";
import { SimpleBarChart } from "@/components/charts/SimpleBarChart";
import { PlantDiseaseDetection } from "@/components/dashboard/PlantDiseaseDetection";
import {
  Droplets,
  Sprout,
  Thermometer,
  Leaf,
} from "lucide-react";
import WeatherCard from "@/components/dashboard/WeatherCard";
import { Card } from "@/components/ui/card";

export default function Dashboard() {
  return (
    <PageLayout title="Dashboard">
      {/* Stat Cards + Weather */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <StatCard
          title="Soil Moisture"
          value="65%"
          icon={Droplets}
          trend={{ value: 5, isPositive: true }}
          subtitle="Average across all fields"
        />
        <StatCard
          title="Crop Health"
          value="Good"
          icon={Sprout}
          variant="primary"
          subtitle="Based on latest scans"
        />
        <StatCard
          title="Temperature"
          value="24°C"
          icon={Thermometer}
          trend={{ value: 2, isPositive: false }}
          subtitle="Last 24 hours average"
        />
        <StatCard
          title="Nitrogen Level"
          value="125 ppm"
          icon={Leaf}
          variant="secondary"
          subtitle="Average across fields"
        />
        <Card>
          <WeatherCard />
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2 mt-4">
        <SimpleAreaChart
          title="Monthly Soil Moisture Trend"
          className="nutritech-card"
        />
        <SimpleBarChart
          title="Field Productivity Comparison"
          className="nutritech-card"
        />
      </div>

      {/* Panels */}
      <div className="grid gap-4 md:grid-cols-2 mt-4">
        <AIRecommendationPanel className="md:h-[500px]" />
        <PlantDiseaseDetection className="md:h-[500px]" />
      </div>
    </PageLayout>
  );
}
