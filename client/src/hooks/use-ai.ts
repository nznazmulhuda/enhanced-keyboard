import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { type TranslateRequest, type EnhanceRequest } from "@shared/schema";

export function useTranslate() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: TranslateRequest) => {
      const res = await fetch(api.ai.translate.path, {
        method: api.ai.translate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Translation failed");
      }

      return api.ai.translate.responses[200].parse(await res.json());
    },
    onError: (error) => {
      toast({
        title: "Translation Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useEnhance() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: EnhanceRequest) => {
      const res = await fetch(api.ai.enhance.path, {
        method: api.ai.enhance.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Enhancement failed");
      }

      return api.ai.enhance.responses[200].parse(await res.json());
    },
    onError: (error) => {
      toast({
        title: "Enhancement Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
