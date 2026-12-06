import { describe, expect, it } from "vitest";
import { addedPlaylistPath } from "./add-playlist";

const added = {
  playlistId: "11111111-1111-4111-8111-111111111111",
  title: "Fixture Crate",
  source: "api_v2",
  trackCount: 6,
} as const;

describe("addedPlaylistPath", () => {
  it("opens the new playlist", () => {
    expect(addedPlaylistPath({ ...added, unavailableCount: 0 })).toBe(
      "/playlists/11111111-1111-4111-8111-111111111111",
    );
  });

  it("carries the number of tracks that could not be read", () => {
    expect(addedPlaylistPath({ ...added, unavailableCount: 3 })).toBe(
      "/playlists/11111111-1111-4111-8111-111111111111?skipped=3",
    );
  });
});
