
import { useState } from "react";
import { getOpenAIApiKey, setOpenAIApiKey, removeOpenAIApiKey } from "@/utils/openaiApiKey";
import { useToast } from "@/hooks/use-toast";

export function useOpenAIApiKey() {
  const [openAIApiKey, setOpenAIApiKeyState] = useState<string>(getOpenAIApiKey());
  const { toast } = useToast();

  const saveApiKey = (key: string) => {
    setOpenAIApiKey(key);
    setOpenAIApiKeyState(key);
    toast({
      title: "API Key Saved",
      description: "Your OpenAI API key is now saved!",
    });
  };

  const clearApiKey = () => {
    removeOpenAIApiKey();
    setOpenAIApiKeyState("");
    toast({
      title: "API Key Removed",
      description: "OpenAI API key removed from this browser.",
    });
  };

  return { openAIApiKey, saveApiKey, clearApiKey };
}
