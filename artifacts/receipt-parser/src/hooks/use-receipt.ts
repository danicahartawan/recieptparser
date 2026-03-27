import { useQueryClient } from "@tanstack/react-query";
import { useParseReceiptText, useUploadReceiptFile } from "@workspace/api-client-react";

export function useReceiptParser() {
  const queryClient = useQueryClient();

  return useParseReceiptText({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["receipts"] });
      },
    },
  });
}

export function useReceiptUploader() {
  const queryClient = useQueryClient();

  return useUploadReceiptFile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["receipts"] });
      },
    },
  });
}
