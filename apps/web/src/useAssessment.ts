import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { AssessmentResponse, Maturity, Horizon } from "@bcm/shared";
import { getAssessment, patchMaturity, putHorizon } from "./api";
import type { RatingsState, HorizonsState } from "./types";

const ASSESSMENT_KEY = ["assessment"] as const;

function toState(data: AssessmentResponse | undefined): { ratings: RatingsState; horizons: HorizonsState } {
  const ratings: RatingsState = {};
  const horizons: HorizonsState = {};
  for (const r of data?.ratings ?? []) {
    ratings[r.domainId] ??= {};
    ratings[r.domainId][r.capabilityId] = r.maturity;
  }
  for (const h of data?.horizons ?? []) {
    horizons[h.domainId] = h.horizon;
  }
  return { ratings, horizons };
}

export function useAssessment() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ASSESSMENT_KEY,
    queryFn: getAssessment,
    // Low write volume, small team — a light poll surfaces other users' edits without websockets.
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });

  const maturityMutation = useMutation({
    mutationFn: ({ domainId, capabilityId, maturity }: { domainId: string; capabilityId: string; maturity: Maturity | null }) =>
      patchMaturity(domainId, capabilityId, maturity),
    onMutate: async ({ domainId, capabilityId, maturity }) => {
      await queryClient.cancelQueries({ queryKey: ASSESSMENT_KEY });
      const previous = queryClient.getQueryData<AssessmentResponse>(ASSESSMENT_KEY);
      queryClient.setQueryData<AssessmentResponse>(ASSESSMENT_KEY, (old) => {
        const base: AssessmentResponse = old ?? { ratings: [], horizons: [] };
        const existingIdx = base.ratings.findIndex((r) => r.domainId === domainId && r.capabilityId === capabilityId);
        const nextRating = { domainId, capabilityId, maturity, updatedBy: null, updatedAt: null };
        const ratings = [...base.ratings];
        if (existingIdx >= 0) ratings[existingIdx] = nextRating;
        else ratings.push(nextRating);
        return { ...base, ratings };
      });
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(ASSESSMENT_KEY, context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ASSESSMENT_KEY });
    },
  });

  const horizonMutation = useMutation({
    mutationFn: ({ domainId, horizon }: { domainId: string; horizon: Horizon | null }) => putHorizon(domainId, horizon),
    onMutate: async ({ domainId, horizon }) => {
      await queryClient.cancelQueries({ queryKey: ASSESSMENT_KEY });
      const previous = queryClient.getQueryData<AssessmentResponse>(ASSESSMENT_KEY);
      queryClient.setQueryData<AssessmentResponse>(ASSESSMENT_KEY, (old) => {
        const base: AssessmentResponse = old ?? { ratings: [], horizons: [] };
        const existingIdx = base.horizons.findIndex((h) => h.domainId === domainId);
        const nextHorizon = { domainId, horizon, updatedBy: null, updatedAt: null };
        const horizons = [...base.horizons];
        if (existingIdx >= 0) horizons[existingIdx] = nextHorizon;
        else horizons.push(nextHorizon);
        return { ...base, horizons };
      });
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(ASSESSMENT_KEY, context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ASSESSMENT_KEY });
    },
  });

  const { ratings, horizons } = toState(query.data);

  return {
    ratings,
    horizons,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    setMaturity: (domainId: string, capabilityId: string, maturity: Maturity | null) =>
      maturityMutation.mutate({ domainId, capabilityId, maturity }),
    setHorizon: (domainId: string, horizon: Horizon | null) => horizonMutation.mutate({ domainId, horizon }),
  };
}
