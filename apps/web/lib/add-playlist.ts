// Adding a playlist from the browser: the POST and where to go afterwards. Shared by
// the Add playlist dialog and the paste field of the empty Playlists page.
import { addPlaylistResponseSchema, apiErrorSchema, type AddPlaylistResponse } from "./api-schemas";

export type SubmitResult =
  { ok: true; playlist: AddPlaylistResponse } | { ok: false; message: string };

/** Never rejects: a server that cannot be reached is an ordinary failed result. */
export async function submitPlaylist(url: string): Promise<SubmitResult> {
  try {
    const response = await fetch("/api/playlists", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const body: unknown = await response.json();

    if (response.ok) {
      const added = addPlaylistResponseSchema.safeParse(body);
      if (added.success) return { ok: true, playlist: added.data };
    } else {
      const failure = apiErrorSchema.safeParse(body);
      if (failure.success) return { ok: false, message: failure.data.error.message };
    }
    return { ok: false, message: "The server sent an unexpected response. Try again." };
  } catch {
    // fetch rejected or the body was not JSON: the server is not reachable.
    return {
      ok: false,
      message: "Could not reach the server. Check it is running, then try again.",
    };
  }
}

/** The new playlist's page, saying how many tracks could not be read when any could not. */
export function addedPlaylistPath({ playlistId, unavailableCount }: AddPlaylistResponse): string {
  const query = unavailableCount > 0 ? `?skipped=${unavailableCount}` : "";
  return `/playlists/${playlistId}${query}`;
}
