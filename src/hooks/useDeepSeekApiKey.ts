
import { useState } from "react";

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

  const saveDeepSeekKey = (key: string) => {
    setDeepSeekApiKey(key);
    setDeepSeekApiKeyState(key);
  };

  const clearDeepSeekKey = () => {
    removeDeepSeekApiKey();
    setDeepSeekApiKeyState("");
  };

  return { deepSeekApiKey, saveDeepSeekKey, clearDeepSeekKey };
}
