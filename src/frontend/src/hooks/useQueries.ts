import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ContactSubmission } from "../backend.d";
import { useActor } from "./useActor";

export function usePortfolioProjects() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["portfolio"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPortfolioProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useClientReviews() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getClientReviews();
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePricing() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["pricing"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPricing();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (form: ContactSubmission) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContact(form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["submissions"] });
    },
  });
}
