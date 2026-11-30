/**
 * A single search suggestion. Ported 1:1 from the manhart.io / trad-directory
 * search: grouped by `type` (artists -> shops -> locations). Builders that turn
 * domain data into `Suggestion[]` stay in the consuming app; SearchBar only
 * renders the list.
 */
export interface Suggestion {
  label: string;
  type: "artist" | "shop" | "location";
  detail?: string;
  id?: number;
  /** Artist count shown on location rows. */
  artistCount?: number;
}
