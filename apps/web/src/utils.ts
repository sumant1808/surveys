import type { Maturity, Horizon } from "@bcm/shared";

export function matClass(v: Maturity | null | undefined): string {
  return v === "High" ? "mat-high" : v === "Medium" ? "mat-medium" : v === "Low" ? "mat-low" : "";
}

export function hzClass(v: Horizon | null | undefined): string {
  return v === "Near-term" ? "hz-near" : v === "Mid-term" ? "hz-mid" : v === "Long-term" ? "hz-long" : "";
}

export function tlClass(v: Maturity | null | undefined): string {
  return v === "High" ? "tl-high" : v === "Medium" ? "tl-medium" : v === "Low" ? "tl-low" : "";
}
