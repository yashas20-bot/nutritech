
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Upload, RefreshCw, AlertCircle, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface DetectionResult {
  disease: string;
  confidence: number;
  description: string;
  treatment: string;
}

export function PlantDiseaseDetection({ className }: { className?: string }) {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const { toast } = useToast();
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Reset previous results
    setResult(null);
    
    // Convert the file to a data URL
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImage(base64String);
    };
    reader.readAsDataURL(file);
  };
  
  const analyzeImage = async () => {
    if (!image) return;
    
    setIsAnalyzing(true);
    
    try {
      // In a real implementation, we would send the image to a ML model
      // For demo purposes, we'll simulate a response after a delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock detection results - in production this would come from a real ML model
      const mockResults: DetectionResult[] = [
        {
          disease: "Late Blight",
          confidence: 0.92,
          description: "Late blight is a devastating disease affecting potatoes and tomatoes, caused by the oomycete pathogen Phytophthora infestans.",
          treatment: "Apply fungicides containing chlorothalonil or mancozeb. Remove infected plants to prevent spread. Improve air circulation around plants."
        },
        {
          disease: "Powdery Mildew",
          confidence: 0.87,
          description: "Powdery mildew appears as white, powdery spots on leaves, stems and sometimes fruit of plants.",
          treatment: "Apply sulfur-based fungicide or neem oil. Improve air circulation and reduce humidity around plants."
        },
        {
          disease: "Healthy Plant",
          confidence: 0.95,
          description: "No disease detected. The plant appears to be healthy.",
          treatment: "Continue regular care and monitoring."
        }
      ];
      
      // Randomly select one result for demo purposes
      const randomIndex = Math.floor(Math.random() * mockResults.length);
      setResult(mockResults[randomIndex]);
      
      toast({
        title: "Analysis Complete",
        description: "Plant image has been analyzed successfully.",
      });
    } catch (error) {
      console.error("Error analyzing image:", error);
      toast({
        title: "Analysis Failed",
        description: "Could not analyze the plant image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };
  
  const resetAnalysis = () => {
    setImage(null);
    setResult(null);
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center">
          <span className="mr-2">Plant Disease Detection</span>
          {result && (
            result.disease === "Healthy Plant" ? 
            <CheckCircle2 className="h-5 w-5 text-green-500" /> : 
            <AlertCircle className="h-5 w-5 text-amber-500" />
          )}
        </CardTitle>
        <CardDescription>Upload a plant leaf image to detect diseases</CardDescription>
      </CardHeader>
      
      <CardContent>
        {!image ? (
          <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
              id="disease-image-upload"
            />
            <label
              htmlFor="disease-image-upload"
              className="cursor-pointer flex flex-col items-center"
            >
              <Upload className="h-10 w-10 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-1">
                Click to upload a leaf image
              </p>
              <p className="text-xs text-gray-400">
                JPG, PNG or WEBP (max 5MB)
              </p>
            </label>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <img
                src={image}
                alt="Plant leaf"
                className="w-full h-48 object-cover rounded-lg"
              />
              {!result && (
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={resetAnalysis}
                >
                  Change
                </Button>
              )}
            </div>
            
            {result ? (
              <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className={`font-medium text-lg ${result.disease === "Healthy Plant" ? "text-green-600" : "text-amber-600"}`}>
                    {result.disease}
                  </h3>
                  <span className="text-sm bg-primary-green/10 text-primary-green px-2 py-0.5 rounded">
                    {Math.round(result.confidence * 100)}% confidence
                  </span>
                </div>
                <p className="text-sm text-gray-600">
                  {result.description}
                </p>
                {result.disease !== "Healthy Plant" && (
                  <div>
                    <h4 className="font-medium text-sm mt-2 mb-1">Recommended Treatment:</h4>
                    <p className="text-sm text-gray-600">{result.treatment}</p>
                  </div>
                )}
              </div>
            ) : (
              <Button 
                className="w-full" 
                onClick={analyzeImage} 
                disabled={isAnalyzing}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>Analyze Image</>
                )}
              </Button>
            )}
          </div>
        )}
      </CardContent>
      
      {result && (
        <CardFooter className="flex justify-between border-t pt-4">
          <p className="text-xs text-gray-500">
            *This is a simulated analysis for demonstration purposes
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={resetAnalysis}
            className="flex items-center"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            New Scan
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
