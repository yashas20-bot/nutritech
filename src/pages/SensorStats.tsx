
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SimpleAreaChart } from "@/components/charts/SimpleAreaChart";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Filter, RefreshCw } from "lucide-react";

// Mock data for sensor readings
const sensorData = [
  { id: 1, sensorId: "S001", location: "Field A", type: "Moisture", value: "68%", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 2, sensorId: "S002", location: "Field A", type: "Temperature", value: "24°C", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 3, sensorId: "S003", location: "Field A", type: "pH", value: "6.5", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 4, sensorId: "S004", location: "Field B", type: "Moisture", value: "45%", status: "Low", timestamp: "2023-04-22 08:30:21" },
  { id: 5, sensorId: "S005", location: "Field B", type: "Temperature", value: "26°C", status: "High", timestamp: "2023-04-22 08:30:21" },
  { id: 6, sensorId: "S006", location: "Field B", type: "pH", value: "7.2", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 7, sensorId: "S007", location: "Field C", type: "Moisture", value: "72%", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 8, sensorId: "S008", location: "Field C", type: "Temperature", value: "22°C", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
  { id: 9, sensorId: "S009", location: "Field C", type: "pH", value: "5.8", status: "Low", timestamp: "2023-04-22 08:30:21" },
  { id: 10, sensorId: "S010", location: "Field D", type: "Moisture", value: "62%", status: "Optimal", timestamp: "2023-04-22 08:30:21" },
];

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "optimal":
        return "bg-green-100 text-green-800";
      case "low":
        return "bg-amber-100 text-amber-800";
      case "high":
        return "bg-blue-100 text-blue-800";
      case "critical":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(status)}`}>
      {status}
    </span>
  );
}

export default function SensorStats() {
  const [selectedLocation, setSelectedLocation] = useState<string>("all");

  const filteredData = selectedLocation === "all" 
    ? sensorData 
    : sensorData.filter(sensor => sensor.location === selectedLocation);
  
  const uniqueLocations = Array.from(new Set(sensorData.map(sensor => sensor.location)));

  return (
    <PageLayout title="Sensor Statistics">
      <div className="space-y-6">
        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Average Soil Moisture</CardTitle>
              <CardDescription>Across all fields</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">61.8%</div>
              <p className="text-xs text-muted-foreground">5% higher than last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Average Temperature</CardTitle>
              <CardDescription>Across all fields</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23.5°C</div>
              <p className="text-xs text-muted-foreground">2°C higher than last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-medium">Average pH Level</CardTitle>
              <CardDescription>Across all fields</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6.4</div>
              <p className="text-xs text-muted-foreground">0.2 lower than last week</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Sensor Data Trends</CardTitle>
                <CardDescription>Past 7 days readings</CardDescription>
              </div>
              <Tabs defaultValue="moisture">
                <TabsList>
                  <TabsTrigger value="moisture">Moisture</TabsTrigger>
                  <TabsTrigger value="temperature">Temperature</TabsTrigger>
                  <TabsTrigger value="ph">pH Level</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <SimpleAreaChart color="#2E7D32" />
          </CardContent>
        </Card>

        {/* Sensor Data Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
              <div>
                <CardTitle>Sensor Readings</CardTitle>
                <CardDescription>Live data from all sensors</CardDescription>
              </div>
              <div className="flex items-center space-x-2">
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Filter by location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {uniqueLocations.map(location => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <RefreshCw className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sensor ID</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Updated</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.length > 0 ? (
                    filteredData.map(sensor => (
                      <TableRow key={sensor.id}>
                        <TableCell className="font-medium">{sensor.sensorId}</TableCell>
                        <TableCell>{sensor.location}</TableCell>
                        <TableCell>{sensor.type}</TableCell>
                        <TableCell>{sensor.value}</TableCell>
                        <TableCell>
                          <StatusBadge status={sensor.status} />
                        </TableCell>
                        <TableCell className="text-muted-foreground">{sensor.timestamp}</TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                        No sensor data found for the selected filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t px-6 py-4">
            <div className="text-sm text-muted-foreground">
              Showing {filteredData.length} of {sensorData.length} sensors
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PageLayout>
  );
}
