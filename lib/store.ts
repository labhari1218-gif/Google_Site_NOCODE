import type { BuildSteps, SitePlan, StructuredIntake } from "@/lib/schema";

const STORAGE_KEY = "gsb:v1";

export type AppState = {
  intake?: StructuredIntake;
  chosenConceptId?: string;
  assets?: {
    logo?: {
      url?: string;
      alt?: string;
    };
    images?: { id: string; role: string; url?: string; alt?: string }[];
  };
  sitePlan?: SitePlan;
  buildSteps?: BuildSteps;
  buildProgress?: {
    doneStepIds: string[];
    notesByStepId: Record<string, string>;
  };
};

const defaultState: AppState = {};

function safeParse(raw: string | null): AppState {
  if (!raw) return defaultState;
  try {
    const parsed = JSON.parse(raw) as AppState;
    return parsed ?? defaultState;
  } catch {
    return defaultState;
  }
}

export function loadState(): AppState {
  if (typeof window === "undefined") return defaultState;
  return safeParse(window.localStorage.getItem(STORAGE_KEY));
}

export function saveState(partial: Partial<AppState>): AppState {
  if (typeof window === "undefined") return defaultState;
  const current = loadState();
  const merged = { ...current, ...partial };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  return merged;
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
