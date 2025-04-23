
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const DS_KEY = "deepseek_api_key_nutritech";

export function getDeepSeekApiKey() {
  return localStorage.getItem(DS_KEY) || "";
}

export function setDeepSeekApiKey(key: string) {
  localStorage.setItem(DS_KEY, key);
}

export function removeDeepSeekApiKey() {
  localStorage.removeItem(DS_KEY);
}

export function useDeepSeekApiKey() {
  const [deepSeekApiKey, setDeepSeekApiKeyState] = useState<string>(getDeepSeekApiKey());
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const { toast } = useToast();

  const validateApiKey = (key: string): boolean => {
    // Updated validation to accept both "sk-" and "sk-or-v1-" prefixes
    return key.trim().startsWith("sk-") || key.trim().startsWith("sk-or-v1-");
  };

  const testConnection = async (key: string): Promise<boolean> => {
    setIsTestingConnection(true);
    
    try {
      // Simple API call to test connectivity
      const response = await fetch("https://api.deepseek.com/v1/models", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json",
        },
      });
      
      if (response.ok) {
        console.log("DeepSeek API connection test successful!");
        return true;
      } else {
        const errorText = await response.text();
        console.error("DeepSeek API connection test failed:", errorText);
        return false;
      }
    } catch (error) {
      console.error("DeepSeek API connection test error:", error);
      return false;
    } finally {
      setIsTestingConnection(false);
    }
  };

  const saveDeepSeekKey = async (key: string) => {
    const trimmedKey = key.trim();
    
    if (!validateApiKey(trimmedKey)) {
      toast({
        title: "Invalid API Key Format",
        description: "DeepSeek API keys typically start with 'sk-' or 'sk-or-v1-'. Please check your key.",
        variant: "destructive",
      });
      return;
    }
    
    // Test connection before saving
    const connectionWorks = await testConnection(trimmedKey);
    
    if (connectionWorks) {
      setDeepSeekApiKey(trimmedKey);
      setDeepSeekApiKeyState(trimmedKey);
      
      toast({
        title: "DeepSeek API Key Saved",
        description: "Your DeepSeek API key has been saved successfully and connection verified.",
      });
    } else {
      toast({
        title: "API Connection Failed",
        description: "Could not connect to DeepSeek API. The key format is valid, but there may be network issues or the key may be invalid.",
        variant: "destructive",
      });
    }
  };

  const clearDeepSeekKey = () => {
    removeDeepSeekApiKey();
    setDeepSeekApiKeyState("");
    
    toast({
      title: "DeepSeek API Key Removed",
      description: "Your DeepSeek API key has been removed.",
    });
  };

  return { 
    deepSeekApiKey, 
    saveDeepSeekKey, 
    clearDeepSeekKey,
    isTestingConnection 
  };
}
