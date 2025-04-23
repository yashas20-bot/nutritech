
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
  const { toast } = useToast();

  const validateApiKey = (key: string): boolean => {
    // Updated validation to accept both "sk-" and "sk-or-v1-" prefixes
    return key.trim().startsWith("sk-") || key.trim().startsWith("sk-or-v1-");
  };

  const saveDeepSeekKey = (key: string) => {
    const trimmedKey = key.trim();
    
    if (!validateApiKey(trimmedKey)) {
      toast({
        title: "Invalid API Key Format",
        description: "DeepSeek API keys typically start with 'sk-' or 'sk-or-v1-'. Please check your key.",
        variant: "destructive",
      });
      return;
    }
    
    setDeepSeekApiKey(trimmedKey);
    setDeepSeekApiKeyState(trimmedKey);
    
    toast({
      title: "DeepSeek API Key Saved",
      description: "Your DeepSeek API key has been saved successfully.",
    });
  };

  const clearDeepSeekKey = () => {
    removeDeepSeekApiKey();
    setDeepSeekApiKeyState("");
    
    toast({
      title: "DeepSeek API Key Removed",
      description: "Your DeepSeek API key has been removed.",
    });
  };

  return { deepSeekApiKey, saveDeepSeekKey, clearDeepSeekKey };
}
