
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, InfoIcon, WifiOff } from "lucide-react";

interface ChatErrorsProps {
  error: string | null;
  missingApiKey: boolean;
}

export function ChatErrors({ error, missingApiKey }: ChatErrorsProps) {
  if (!error && !missingApiKey) return null;

  if (missingApiKey) {
    return (
      <Alert className="bg-amber-50 border-amber-300">
        <InfoIcon className="h-4 w-4 text-amber-600" />
        <AlertTitle className="text-amber-800">API Key Required</AlertTitle>
        <AlertDescription className="text-amber-700">
          <p className="mb-2">To use the AI chat feature, you need to add your OpenAI API key to the Supabase Edge Function Secrets.</p>
          <ol className="list-decimal list-inside space-y-1">
            <li>Go to your Supabase project dashboard</li>
            <li>Navigate to Edge Functions</li>
            <li>Select the "chat" function</li>
            <li>Click on "Environment variables"</li>
            <li>Add <code className="bg-amber-100 px-1 rounded">OPENAI_API_KEY</code> with your OpenAI API key</li>
            <li>Deploy the function again</li>
          </ol>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && error.includes("Perplexity API")) {
    return (
      <Alert variant="destructive">
        <WifiOff className="h-4 w-4" />
        <AlertTitle>Perplexity API Error</AlertTitle>
        <AlertDescription>
          <p>{error}</p>
          <p className="mt-2 text-sm">The free API service may be experiencing high traffic or quota limits. Try again in a few minutes or add your own OpenAI API key above.</p>
          <p className="mt-1 text-xs text-red-700">Note: The guest API key has very limited usage. For reliable service, consider using your own API key.</p>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && error.includes("connection failed") || error.includes("timed out") || error.includes("Failed to fetch")) {
    return (
      <Alert variant="destructive">
        <WifiOff className="h-4 w-4" />
        <AlertTitle>Connection Error</AlertTitle>
        <AlertDescription>
          <p>{error}</p>
          <p className="mt-2 text-sm">Please check your internet connection and try again. If the problem persists, the service may be temporarily unavailable.</p>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && error.includes("Edge Function")) {
    return (
      <Alert variant="destructive">
        <WifiOff className="h-4 w-4" />
        <AlertTitle>Connection Error</AlertTitle>
        <AlertDescription>
          <p>{error}</p>
          <p className="mt-2 text-sm">Please check your Supabase configuration and network connection.</p>
        </AlertDescription>
      </Alert>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return null;
}
