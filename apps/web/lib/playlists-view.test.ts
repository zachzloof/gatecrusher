import { describe, expect, it } from "vitest";
import type { PlaylistSummaryDto } from "./api-schemas";
import {
  columnValue,
  nextPlaylistSort,
  PLAYLIST_COLUMNS,
  playlistTotals,
  sortPlaylists,
} from "./playlists-view";

function playlist(title: string, overrides: Partial<PlaylistSummaryDto> = {}): PlaylistSummaryDto {
  return {
    id: "11111111-1111-4111-8111-111111111111",
    title,
    owner: null,
    soundcloudUrl: "https://soundcloud.com/fixture/sets/fixture",
    artworkUrl: null,
    ingestSource: "api_v2",
    lastIngestedAt: null,
    trackCount: 0,
    counts: { native: 0, gate: 0, buy: 0, none: 0 },
    downloads: { count: 0, bytes: 0 },
    drmCount: 0,
    ...overrides,
  };
}

const CRATE = playlist("Fixture Crate", {
  trackCount: 6,
  counts: { native: 1, gate: 2, buy: 2, none: 1 },
  downloads: { count: 1, bytes: 8_912_896 },
});
const TECHNO = playlist("peak time techno", {
  trackCount: 128,
  counts: { native: 41, gate: 52, buy: 30, none: 5 },
  downloads: { count: 37, bytes: 3_000_000_000 },
  drmCount: 5,
});
const WARM_UP = playlist("Warm-up", {
  trackCount: 7,
  counts: { native: 7, gate: 0, buy: 0, none: 0 },
  downloads: { count: 7, bytes: 70_000_000 },
});
const ALL = [CRATE, TECHNO, WARM_UP];

const titles = (playlists: PlaylistSummaryDto[]) => playlists.map((entry) => entry.title);

describe("columnValue", () => {
  it("reads every column of the table from the summary", () => {
    expect(PLAYLIST_COLUMNS.map((column) => columnValue(TECHNO, column))).toEqual([128, 37, 5]);
  });
});

describe("nextPlaylistSort", () => {
  it("starts a number column with the largest first", () => {
    expect(nextPlaylistSort(null, "drm")).toEqual({ key: "drm", direction: "desc" });
  });

  it("starts the title column at A", () => {
    expect(nextPlaylistSort(null, "title")).toEqual({ key: "title", direction: "asc" });
  });

  it("flips on the second click and clears on the third", () => {
    const first = nextPlaylistSort(null, "tracks");
    const second = nextPlaylistSort(first, "tracks");
    expect(second).toEqual({ key: "tracks", direction: "asc" });
    expect(nextPlaylistSort(second, "tracks")).toBeNull();
  });

  it("starts over when another column is clicked", () => {
    expect(nextPlaylistSort({ key: "tracks", direction: "asc" }, "onDisk")).toEqual({
      key: "onDisk",
      direction: "desc",
    });
  });
});

describe("sortPlaylists", () => {
  it("keeps the given order when there is no sort, and returns a copy", () => {
    const sorted = sortPlaylists(ALL, null);
    expect(sorted).toEqual(ALL);
    expect(sorted).not.toBe(ALL);
  });

  it("sorts by a number column in both directions", () => {
    expect(titles(sortPlaylists(ALL, { key: "tracks", direction: "desc" }))).toEqual([
      "peak time techno",
      "Warm-up",
      "Fixture Crate",
    ]);
    expect(titles(sortPlaylists(ALL, { key: "onDisk", direction: "asc" }))).toEqual([
      "Fixture Crate",
      "Warm-up",
      "peak time techno",
    ]);
  });

  it("sorts titles without regard to case", () => {
    expect(titles(sortPlaylists(ALL, { key: "title", direction: "asc" }))).toEqual([
      "Fixture Crate",
      "peak time techno",
      "Warm-up",
    ]);
  });

  it("keeps the given order between playlists that tie, in either direction", () => {
    const tied = [playlist("b"), playlist("a"), playlist("c")];
    expect(titles(sortPlaylists(tied, { key: "drm", direction: "desc" }))).toEqual(["b", "a", "c"]);
    expect(titles(sortPlaylists(tied, { key: "drm", direction: "asc" }))).toEqual(["b", "a", "c"]);
  });
});

describe("playlistTotals", () => {
  it("adds up tracks, files and bytes", () => {
    expect(playlistTotals(ALL)).toEqual({
      playlists: 3,
      tracks: 141,
      onDisk: 45,
      bytes: 3_078_912_896,
    });
  });

  it("is all zeros for no playlists", () => {
    expect(playlistTotals([])).toEqual({ playlists: 0, tracks: 0, onDisk: 0, bytes: 0 });
  });
});
