import type { Metadata } from "next";
import { PlaylistsView } from "@/components/playlists-view";

export const metadata: Metadata = { title: "Playlists" };

export default function PlaylistsPage() {
  // The view renders the page header itself: its totals come from the same data.
  return <PlaylistsView />;
}
