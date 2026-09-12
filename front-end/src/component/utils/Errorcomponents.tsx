import { AlertCircle } from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

interface AlertDestructiveProps {
  ErrorTitle: string;
  ErrorDescription: string;
}

export function AlertDestructive({ErrorTitle,ErrorDescription,}: AlertDestructiveProps) {
  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircle />

      <AlertTitle>{ErrorTitle}</AlertTitle>

      <AlertDescription>
        {ErrorDescription}
      </AlertDescription>
    </Alert>
  );
}