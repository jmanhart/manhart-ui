import type { Suggestion } from "./types";

/**
 * Dummy suggestions for demos, stories and empty-state previews. Not wired to
 * any real data — build your own `Suggestion[]` in the app. Shape mirrors the
 * manhart.io / trad-directory search (artists -> shops -> locations).
 */
export const sampleSuggestions: Suggestion[] = [
  { type: "artist", label: "Dmitriy Samohin", detail: "@dmitriysamohin", id: 1 },
  { type: "artist", label: "Nikko Hurtado", detail: "@nikkohurtado", id: 2 },
  { type: "artist", label: "Kari Barba", detail: "@karibarba", id: 3 },
  { type: "shop", label: "Black Anchor Collective", detail: "Hesperia, CA", id: 4 },
  { type: "shop", label: "Elektric Revival", detail: "Austin, TX", id: 5 },
  { type: "location", label: "Los Angeles", artistCount: 128 },
  { type: "location", label: "London", artistCount: 64 },
  { type: "location", label: "Tokyo", artistCount: 1 },
];
