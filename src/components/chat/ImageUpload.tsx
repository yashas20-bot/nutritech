
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Image, Camera, X } from "lucide-react";

interface ImageUploadProps {
  onImageSelect: (imageUrl: string | null) => void;
  selectedImage: string | null;
}

export function ImageUpload({ onImageSelect, selectedImage }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // Convert the file to a data URL
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        onImageSelect(base64String);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Error processing image:", error);
      setIsUploading(false);
    }
  };

  const handleRemoveImage = () => {
    onImageSelect(null);
  };

  return (
    <div className="w-full">
      {selectedImage ? (
        <div className="relative mt-2 mb-4">
          <div className="relative w-full h-40 bg-gray-100 rounded-md overflow-hidden">
            <img 
              src={selectedImage} 
              alt="Selected crop" 
              className="w-full h-full object-cover"
            />
            <Button 
              variant="destructive" 
              size="icon" 
              className="absolute top-2 right-2 h-8 w-8 rounded-full"
              onClick={handleRemoveImage}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center mt-2">
          <Input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
            id="image-upload"
            disabled={isUploading}
          />
          <label
            htmlFor="image-upload"
            className="cursor-pointer flex items-center justify-center bg-primary-green/10 text-primary-green hover:bg-primary-green/20 transition-colors rounded-md py-2 px-3 text-sm w-full"
          >
            {isUploading ? (
              "Processing image..."
            ) : (
              <>
                <Camera className="h-4 w-4 mr-2" />
                Upload crop image
              </>
            )}
          </label>
        </div>
      )}
    </div>
  );
}
