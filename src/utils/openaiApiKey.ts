
const API_KEY_KEY = "openai_api_key_nutritech";
export function getOpenAIApiKey() {
  return localStorage.getItem(API_KEY_KEY) || "";
}
export function setOpenAIApiKey(key: string) {
  localStorage.setItem(API_KEY_KEY, key);
}
export function removeOpenAIApiKey() {
  localStorage.removeItem(API_KEY_KEY);
}
