import type { AssessmentResponse, Maturity, Horizon } from "@bcm/shared";

const API_URL = import.meta.env.VITE_API_URL as string | undefined;

if (!API_URL) {
  // eslint-disable-next-line no-console
  console.warn("VITE_API_URL is not set — API calls will fail. Copy .env.local.example to .env.local.");
}

let authHeader: () => Record<string, string> = () => ({});

/** Wired up in step 5 (Cognito integration) to attach a Bearer token to every request. */
export function setAuthHeaderProvider(fn: () => Record<string, string>) {
  authHeader = fn;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...authHeader(),
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`${init?.method ?? "GET"} ${path} failed: ${res.status} ${body}`);
  }
  return res.json() as Promise<T>;
}

export function getAssessment(): Promise<AssessmentResponse> {
  return request<AssessmentResponse>("/assessment");
}

export function patchMaturity(domainId: string, capabilityId: string, maturity: Maturity | null) {
  return request(`/domains/${domainId}/capabilities/${capabilityId}/maturity`, {
    method: "PATCH",
    body: JSON.stringify({ maturity }),
  });
}

export function putHorizon(domainId: string, horizon: Horizon | null) {
  return request(`/domains/${domainId}/horizon`, {
    method: "PUT",
    body: JSON.stringify({ horizon }),
  });
}
