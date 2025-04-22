
export function containsRecommendation(text: string): boolean {
  const recommendationKeywords = [
    "recommend", "recommendation", "suggest", "solution", 
    "action plan", "steps to take", "treatment", "application",
    "you should", "optimal solution", "RECOMMENDATION"
  ];
  return recommendationKeywords.some(keyword => 
    text.toLowerCase().includes(keyword.toLowerCase())
  );
}
