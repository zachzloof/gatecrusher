// Columns, sorting and totals for the playlists table. Pure, so it is unit-tested
// without rendering anything.
import type { PlaylistSummaryDto } from "./api-schemas";

/** The numeric columns of the playlists table, in display order. */
export const PLAYLIST_COLUMNS = ["tracks", "onDisk", "drm"] as const;
export type PlaylistColumn = (typeof PLAYLIST_COLUMNS)[number];

export const PLAYLIST_COLUMN_LABELS: Record<PlaylistColumn, string> = {
  tracks: "Tracks",
  onDisk: "On disk",
  drm: "DRM",
};

export type PlaylistSortKey = "title" | PlaylistColumn;
export type SortDirection = "asc" | "desc";

export interface PlaylistSort {
  key: PlaylistSortKey;
  direction: SortDirection;
}

export function columnValue(playlist: PlaylistSummaryDto, column: PlaylistColumn): number {
  if (column === "tracks") return playlist.trackCount;
  if (column === "onDisk") return playlist.downloads.count;
  return playlist.drmCount;
}

/** Numbers start with the largest first, titles with A. */
export function firstDirection(key: PlaylistSortKey): SortDirection {
  return key === "title" ? "asc" : "desc";
}

/**
 * A new column starts in its natural direction, a second click flips it, and a third
 * returns to `null`: the order the server lists the playlists in.
 */
export function nextPlaylistSort(
  current: PlaylistSort | null,
  key: PlaylistSortKey,
): PlaylistSort | null {
  const first = firstDirection(key);
  if (current === null || current.key !== key) return { key, direction: first };
  if (current.direction === first) return { key, direction: first === "asc" ? "desc" : "asc" };
  return null;
}

const collator = new Intl.Collator("en", { sensitivity: "base", numeric: true });

/** A sorted copy. Ties, and a `null` sort, keep the order the playlists came in. */
export function sortPlaylists(
  playlists: readonly PlaylistSummaryDto[],
  sort: PlaylistSort | null,
): PlaylistSummaryDto[] {
  if (sort === null) return [...playlists];
  const { key } = sort;
  const flip = sort.direction === "asc" ? 1 : -1;
  return playlists
    .map((playlist, index) => ({ playlist, index }))
    .sort((a, b) => {
      const compared =
        key === "title"
          ? collator.compare(a.playlist.title, b.playlist.title)
          : columnValue(a.playlist, key) - columnValue(b.playlist, key);
      return compared !== 0 ? compared * flip : a.index - b.index;
    })
    .map(({ playlist }) => playlist);
}

export interface PlaylistTotals {
  playlists: number;
  tracks: number;
  onDisk: number;
  bytes: number;
}

export function playlistTotals(playlists: readonly PlaylistSummaryDto[]): PlaylistTotals {
  const totals: PlaylistTotals = { playlists: playlists.length, tracks: 0, onDisk: 0, bytes: 0 };
  for (const playlist of playlists) {
    totals.tracks += playlist.trackCount;
    totals.onDisk += playlist.downloads.count;
    totals.bytes += playlist.downloads.bytes;
  }
  return totals;
}
