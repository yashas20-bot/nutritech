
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

  if (error && error.includes("DeepSeek API key is invalid")) {
    return (
      <Alert variant="destructive" className="bg-red-50 border-red-300">
        <AlertCircle className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">DeepSeek API Key Invalid</AlertTitle>
        <AlertDescription className="text-red-700">
          <p>{error}</p>
          <p className="mt-2 text-sm">
            The API key you provided for DeepSeek is not valid. DeepSeek API keys typically start with "sk-" or "sk-or-v1-".
          </p>
          <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-md">
            <p className="text-amber-800 font-medium">Solutions:</p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-amber-700 mt-1">
              <li>Check that you copied the full API key correctly from DeepSeek</li>
              <li>Make sure your DeepSeek account is active and the API key hasn't expired</li>
              <li>You can get a new API key from your DeepSeek account dashboard</li>
              <li>Alternatively, you can use OpenAI by entering your OpenAI API key</li>
            </ol>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && error.includes("DeepSeek API")) {
    return (
      <Alert variant="destructive" className="bg-red-50 border-red-300">
        <AlertCircle className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">DeepSeek API Error</AlertTitle>
        <AlertDescription className="text-red-700">
          <p>{error}</p>
          <p className="mt-2 text-sm">
            There was an error with your DeepSeek API request. This could be due to an invalid API key or a problem with the DeepSeek service.
          </p>
          <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-md">
            <p className="text-amber-800 font-medium">Solutions:</p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-amber-700 mt-1">
              <li>Check that your DeepSeek API key is valid</li>
              <li>Try again in a few minutes</li>
              <li>If the issue persists, you can use OpenAI instead by entering your OpenAI API key</li>
            </ol>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && error.includes("Perplexity API")) {
    return (
      <Alert variant="destructive" className="bg-red-50 border-red-300">
        <WifiOff className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">Perplexity API Error</AlertTitle>
        <AlertDescription className="text-red-700">
          <p>{error}</p>
          <p className="mt-2 text-sm">
            <strong>Why this happens:</strong> The free API service has very limited capacity and is shared by many users.
          </p>
          <div className="mt-3 p-2 bg-amber-50 border border-amber-200 rounded-md">
            <p className="text-amber-800 font-medium">Solutions:</p>
            <ol className="list-decimal list-inside space-y-1 text-sm text-amber-700 mt-1">
              <li>Try again in a few minutes when traffic might be lower</li>
              <li>Enter your own DeepSeek or OpenAI API key in the field above (recommended for reliable service)</li>
              <li>If multiple attempts fail, come back later when the free API quota has refreshed</li>
            </ol>
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  if (error && (error.includes("connection failed") || error.includes("timed out") || error.includes("Failed to fetch"))) {
    return (
      <Alert variant="destructive" className="bg-red-50 border-red-300">
        <WifiOff className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">Connection Error</AlertTitle>
        <AlertDescription className="text-red-700">
          <p>{error}</p>
          <p className="mt-2 text-sm">Check your internet connection and try again. If your connection is stable, the service may be temporarily unavailable or experiencing high traffic.</p>
          <p className="mt-2 text-sm font-medium">Consider adding your own OpenAI API key above for more reliable service.</p>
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
