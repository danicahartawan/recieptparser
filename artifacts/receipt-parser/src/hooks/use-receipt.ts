import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useParseReceiptText } from "@workspace/api-client-react";

// Wrap the generated hook to provide a slightly more tailored experience 
// if needed, though the generated hook is perfectly fine to use directly.
// This matches the architectural instruction to have use-*.ts hooks for resources.

export function useReceiptParser() {
  const queryClient = useQueryClient();
  
  return useParseReceiptText({
    mutation: {
      onSuccess: () => {
        // Invalidate any potential receipt list queries if we had them
        queryClient.invalidateQueries({ queryKey: ["receipts"] });
      }
    }
  });
}
