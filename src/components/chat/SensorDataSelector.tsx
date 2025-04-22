
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SensorData } from "@/types/chat";
import { Thermometer, Droplets, Leaf } from "lucide-react";

interface SensorDataSelectorProps {
  onSensorDataSelect: (data: SensorData | null) => void;
  sensorData: SensorData | null;
}

export function SensorDataSelector({ onSensorDataSelect, sensorData }: SensorDataSelectorProps) {
  const [localSensorData, setLocalSensorData] = useState<SensorData>(sensorData || {
    soilMoisture: 0,
    temperature: 0,
    humidity: 0,
    pH: 0,
    nitrogen: 0,
    phosphorus: 0,
    potassium: 0
  });

  const handleInputChange = (field: keyof SensorData, value: string) => {
    const numValue = value === "" ? 0 : parseFloat(value);
    setLocalSensorData(prev => ({
      ...prev,
      [field]: numValue
    }));
  };

  const handleApply = () => {
    // Only apply if at least one value is non-zero
    const hasValues = Object.values(localSensorData).some(value => value > 0);
    onSensorDataSelect(hasValues ? localSensorData : null);
  };

  const handleClear = () => {
    setLocalSensorData({
      soilMoisture: 0,
      temperature: 0,
      humidity: 0,
      pH: 0,
      nitrogen: 0,
      phosphorus: 0,
      potassium: 0
    });
    onSensorDataSelect(null);
  };

  const isSensorDataActive = sensorData && Object.values(sensorData).some(value => value > 0);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          size="sm" 
          className={`gap-2 ${isSensorDataActive ? 'bg-primary-green/10 text-primary-green border-primary-green/30' : ''}`}
        >
          <Thermometer className="h-4 w-4" />
          {isSensorDataActive ? 'Sensor Data Added' : 'Add Sensor Data'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="space-y-4">
          <h4 className="font-medium">Add Sensor Data</h4>
          <p className="text-sm text-muted-foreground">Add your sensor readings to get AI recommendations based on current crop conditions.</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="soilMoisture" className="flex items-center gap-1">
                <Droplets className="h-3 w-3" /> Soil Moisture (%)
              </Label>
              <Input
                id="soilMoisture"
                type="number"
                placeholder="e.g. 65"
                value={localSensorData.soilMoisture === 0 ? "" : localSensorData.soilMoisture}
                onChange={(e) => handleInputChange("soilMoisture", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="temperature" className="flex items-center gap-1">
                <Thermometer className="h-3 w-3" /> Temperature (°C)
              </Label>
              <Input
                id="temperature"
                type="number"
                placeholder="e.g. 24"
                value={localSensorData.temperature === 0 ? "" : localSensorData.temperature}
                onChange={(e) => handleInputChange("temperature", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="pH">pH Level</Label>
              <Input
                id="pH"
                type="number"
                step="0.1"
                placeholder="e.g. 6.5"
                value={localSensorData.pH === 0 ? "" : localSensorData.pH}
                onChange={(e) => handleInputChange("pH", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="humidity" className="flex items-center gap-1">
                <Droplets className="h-3 w-3" /> Humidity (%)
              </Label>
              <Input
                id="humidity"
                type="number"
                placeholder="e.g. 60"
                value={localSensorData.humidity === 0 ? "" : localSensorData.humidity}
                onChange={(e) => handleInputChange("humidity", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="nitrogen" className="flex items-center gap-1">
                <Leaf className="h-3 w-3" /> Nitrogen (ppm)
              </Label>
              <Input
                id="nitrogen"
                type="number"
                placeholder="e.g. 120"
                value={localSensorData.nitrogen === 0 ? "" : localSensorData.nitrogen}
                onChange={(e) => handleInputChange("nitrogen", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phosphorus">Phosphorus (ppm)</Label>
              <Input
                id="phosphorus"
                type="number"
                placeholder="e.g. 45"
                value={localSensorData.phosphorus === 0 ? "" : localSensorData.phosphorus}
                onChange={(e) => handleInputChange("phosphorus", e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="potassium">Potassium (ppm)</Label>
              <Input
                id="potassium"
                type="number"
                placeholder="e.g. 200"
                value={localSensorData.potassium === 0 ? "" : localSensorData.potassium}
                onChange={(e) => handleInputChange("potassium", e.target.value)}
              />
            </div>
          </div>
          
          <div className="flex justify-between">
            <Button variant="outline" size="sm" onClick={handleClear}>
              Clear All
            </Button>
            <Button size="sm" onClick={handleApply}>
              Apply
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
