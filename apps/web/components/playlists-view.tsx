"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useRef, useState, type RefObject } from "react";
import { AddPlaylistDialog } from "@/components/add-playlist-dialog";
import { Artwork } from "@/components/artwork";
import { ErrorState } from "@/components/data-states";
import { DeletePlaylistDialog } from "@/components/delete-playlist-dialog";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { PastePlaylistForm } from "@/components/paste-playlist-form";
import {
  listPlaylistsResponseSchema,
  type DeletePlaylistResponse,
  type PlaylistSummaryDto,
} from "@/lib/api-schemas";
import { countOf, formatBytes, formatCount } from "@/lib/format";
import {
  columnValue,
  firstDirection,
  nextPlaylistSort,
  PLAYLIST_COLUMN_LABELS,
  PLAYLIST_COLUMNS,
  playlistTotals,
  sortPlaylists,
  type PlaylistColumn,
  type PlaylistSort,
  type PlaylistSortKey,
} from "@/lib/playlists-view";
import { useApi } from "@/lib/use-api";
import { cn } from "@/lib/utils";

/**
 * From 768px the list is a table: the title, three number columns and the delete button.
 * Every row and the header share this template, which is what keeps the numbers in line.
 */
const TABLE_COLUMNS =
  "md:grid-cols-[minmax(0,1fr)_repeat(3,6.5rem)_2.5rem] xl:grid-cols-[minmax(0,1fr)_repeat(3,8rem)_3rem]";

interface ColumnStyle {
  /** The column head: a tab of label stock in the column's colour. */
  tab: string;
  /** The same colour, faint, down the column. */
  band: string;
  /** The key beside the caption below 768px, where there is no column head. */
  swatch: string;
  /** A count above zero, in the column's colour. */
  count: string;
}

/** The label always says what the column is; the colour only repeats it. */
const COLUMN_STYLES: Record<PlaylistColumn, ColumnStyle> = {
  tracks: {
    tab: "bg-brand text-bg",
    band: "md:bg-brand/7",
    swatch: "bg-brand",
    count: "text-brand",
  },
  onDisk: { tab: "bg-ok text-bg", band: "md:bg-ok/7", swatch: "bg-ok", count: "text-ok" },
  drm: { tab: "bg-drm text-bg", band: "md:bg-drm/7", swatch: "bg-drm", count: "text-drm" },
};

/** The sort menu's wording below 768px, where a column's bare name would not say which way. */
const SORT_MENU_LABELS: Record<PlaylistColumn, string> = {
  tracks: "Most tracks",
  onDisk: "Most on disk",
  drm: "Most DRM",
};

const ariaSort = (sort: PlaylistSort | null, key: PlaylistSortKey) =>
  sort?.key !== key ? "none" : sort.direction === "asc" ? "ascending" : "descending";

interface SortButtonProps {
  label: string;
  sortKey: PlaylistSortKey;
  sort: PlaylistSort | null;
  onSort: (key: PlaylistSortKey) => void;
  /**
   * Number columns, whose heads are coloured tabs: the label keeps to the right edge,
   * over the digits, and the focus ring is drawn inside the tab, in ink.
   */
  numeric?: boolean;
}

function SortButton({ label, sortKey, sort, onSort, numeric }: SortButtonProps) {
  const active = sort?.key === sortKey;
  const Arrow = sort?.direction === "asc" ? ArrowUp : ArrowDown;
  return (
    <button
      type="button"
      onClick={() => onSort(sortKey)}
      className={cn(
        "type-label relative flex size-full items-center gap-1 text-label",
        numeric === true
          ? "justify-end pr-2 focus-visible:-outline-offset-3 focus-visible:outline-bg xl:pr-3"
          : "px-3 hover:text-text",
        active && numeric !== true && "text-text",
      )}
    >
      {/* The arrow sits clear of the label, so the label never moves when the sort does. */}
      {active && (
        <Arrow
          className={cn("shrink-0", numeric === true ? "absolute left-2 size-3" : "size-3")}
          aria-hidden="true"
        />
      )}
      {label}
    </button>
  );
}

interface HeaderRowProps {
  sort: PlaylistSort | null;
  onSort: (key: PlaylistSortKey) => void;
}

function HeaderRow({ sort, onSort }: HeaderRowProps) {
  return (
    <div role="rowgroup">
      <div role="row" className={cn("hidden h-8 text-text-muted md:grid", TABLE_COLUMNS)}>
        <div role="columnheader" aria-sort={ariaSort(sort, "title")} className="flex">
          <SortButton label="Playlist" sortKey="title" sort={sort} onSort={onSort} />
        </div>
        {PLAYLIST_COLUMNS.map((column) => (
          <div
            key={column}
            role="columnheader"
            aria-sort={ariaSort(sort, column)}
            className={cn(
              // Hover dims the tab: brightening it would leave the palette.
              "flex border-l-2 border-surface-1 transition-opacity duration-150 ease-out has-[button:hover]:opacity-85",
              COLUMN_STYLES[column].tab,
            )}
          >
            <SortButton
              label={PLAYLIST_COLUMN_LABELS[column]}
              sortKey={column}
              sort={sort}
              onSort={onSort}
              numeric
            />
          </div>
        ))}
        <div role="columnheader">
          <span className="sr-only">Delete</span>
        </div>
      </div>
    </div>
  );
}

function CountCell({ playlist, column }: { playlist: PlaylistSummaryDto; column: PlaylistColumn }) {
  const value = columnValue(playlist, column);
  const style = COLUMN_STYLES[column];
  return (
    <div
      role="cell"
      className={cn(
        "flex flex-col items-center font-mono tabular-nums md:relative md:items-end md:justify-center md:pr-2 xl:pr-3",
        style.band,
      )}
    >
      <span
        className={cn(
          // One size and one line box for every count, so a zero sits on the same line.
          "text-base/5",
          value === 0 ? "text-text-muted" : cn("font-bold", style.count),
        )}
      >
        {formatCount(value)}
      </span>
      {column === "onDisk" && value > 0 && (
        // Under the count in the table; below 768px it goes under the caption, so the
        // counts and captions of a row stay on the same two lines.
        <span className="order-last mt-0.5 text-caption text-text-muted md:absolute md:top-[calc(50%+0.625rem)] md:right-2 md:mt-0 md:text-label/3.5 xl:right-3">
          {formatBytes(playlist.downloads.bytes)}
        </span>
      )}
      <span className="mt-0.5 flex items-center gap-1 font-sans text-caption font-semibold tracking-label text-text-muted uppercase md:hidden">
        <span aria-hidden="true" className={cn("size-1.5 shrink-0", style.swatch)} />
        {PLAYLIST_COLUMN_LABELS[column]}
      </span>
    </div>
  );
}

interface PlaylistRowProps {
  playlist: PlaylistSummaryDto;
  onDeleted: (removed: DeletePlaylistResponse) => void;
  focusAfterDelete: RefObject<HTMLElement | null>;
}

function PlaylistRow({ playlist, onDeleted, focusAfterDelete }: PlaylistRowProps) {
  return (
    <div
      role="row"
      className={cn(
        // Below 768px: the title on one line, the three counts and the delete button under it.
        "relative grid grid-cols-[repeat(3,minmax(0,1fr))_2.5rem] border-b border-border py-3 transition-colors duration-150 ease-out last:border-b-0 hover:bg-surface-2 md:py-0",
        TABLE_COLUMNS,
      )}
    >
      <div
        role="cell"
        className="col-span-full flex min-w-0 items-center gap-3 pr-3 pb-2.5 pl-3 md:col-span-1 md:py-2 md:pr-2"
      >
        <Artwork url={playlist.artworkUrl} size="md" />
        <span className="min-w-0">
          {/* The link is stretched over the whole row; only the delete button sits above it. */}
          <Link
            href={`/playlists/${playlist.id}`}
            title={playlist.title}
            className="block truncate text-sm font-semibold text-text after:absolute after:inset-0 md:max-lg:line-clamp-2 md:max-lg:leading-4.5 md:max-lg:whitespace-normal"
          >
            {playlist.title}
          </Link>
          <span className="block truncate text-xs text-text-muted">
            {playlist.owner ?? "Unknown owner"}
          </span>
        </span>
      </div>
      {PLAYLIST_COLUMNS.map((column) => (
        <CountCell key={column} playlist={playlist} column={column} />
      ))}
      <div role="cell" className="flex items-center justify-center">
        <DeletePlaylistDialog
          playlist={playlist}
          onDeleted={onDeleted}
          focusAfterDelete={focusAfterDelete}
        />
      </div>
    </div>
  );
}

/** Loading state: the table's own header and row heights, so nothing jumps when data arrives. */
function PlaylistsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading playlists"
      className="overflow-hidden rounded-panel border border-border bg-surface-1"
    >
      {/* The column tabs are known before any data is: they stand while it loads. */}
      <div aria-hidden="true" className={cn("hidden h-8 md:grid", TABLE_COLUMNS)}>
        <div />
        {PLAYLIST_COLUMNS.map((column) => (
          <div
            key={column}
            className={cn(
              "type-label flex items-center justify-end border-l-2 border-surface-1 pr-2 text-label xl:pr-3",
              COLUMN_STYLES[column].tab,
            )}
          >
            {PLAYLIST_COLUMN_LABELS[column]}
          </div>
        ))}
        <div />
      </div>
      {Array.from({ length: 4 }, (_, index) => (
        <div
          key={index}
          className="flex h-27.5 items-start gap-3 border-b border-border px-3 pt-3 last:border-b-0 md:h-14 md:items-center md:pt-0"
        >
          <div className="size-10 shrink-0 rounded-full bg-surface-2" />
          <div className="mt-3.5 h-3 w-2/5 rounded-control bg-surface-2 md:mt-0" />
          <div className="mt-3.5 ml-auto h-3 w-1/3 rounded-control bg-surface-2 md:mt-0" />
        </div>
      ))}
    </div>
  );
}

/** "Deleted tekno and its 7 files (70.3 MB)." */
function deletedMessage(title: string, removed: DeletePlaylistResponse): string {
  if (removed.deletedFiles === 0) return `Deleted ${title}.`;
  return `Deleted ${title} and its ${countOf(removed.deletedFiles, "file")} (${formatBytes(removed.freedBytes)}).`;
}

/** One total: the number in paper, what it counts in the muted colour around it. */
function Total({ count, label }: { count: number; label: string }) {
  return (
    <span className="whitespace-nowrap">
      <span className="font-bold text-text">{formatCount(count)}</span> {label}
    </span>
  );
}

/** "6 playlists  1,254 tracks  347 on disk (27.3 GB)": set apart by space, not by a mark. */
function Totals({ playlists }: { playlists: readonly PlaylistSummaryDto[] }) {
  const totals = playlistTotals(playlists);
  // One line from 640px. Below that, two whole lines: what is listed, then what is on
  // disk, so the line never breaks inside "27.3 GB". The spaces between the pieces are
  // real text: the gap is only how wide they look.
  return (
    <span className="flex flex-wrap gap-x-4 font-mono tabular-nums">
      <Total count={totals.playlists} label={totals.playlists === 1 ? "playlist" : "playlists"} />{" "}
      <Total count={totals.tracks} label={totals.tracks === 1 ? "track" : "tracks"} />{" "}
      <span className="whitespace-nowrap max-sm:basis-full">
        <Total count={totals.onDisk} label="on disk" />
        {totals.onDisk > 0 && ` (${formatBytes(totals.bytes)})`}
      </span>
    </span>
  );
}

const WHAT_THIS_IS = "SoundCloud playlists and how each track in them can be downloaded.";

/** The Playlists page: its header (with live totals), the notice line and the table. */
export function PlaylistsView() {
  const { state, reload, refresh } = useApi("/api/playlists", listPlaylistsResponseSchema);
  const [notice, setNotice] = useState<string | null>(null);
  const [sort, setSort] = useState<PlaylistSort | null>(null);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const sortMenuId = useId();

  const playlists = state.status === "ok" ? state.data.playlists : null;
  const sorted = useMemo(
    () => (playlists === null ? [] : sortPlaylists(playlists, sort)),
    [playlists, sort],
  );
  const onSort = (key: PlaylistSortKey) => setSort((current) => nextPlaylistSort(current, key));

  const description =
    state.status === "loading" ? (
      <span
        aria-hidden="true"
        className="inline-block h-3 w-56 max-w-full rounded-control bg-surface-2 align-middle"
      />
    ) : playlists === null ? undefined : playlists.length === 0 ? (
      WHAT_THIS_IS
    ) : (
      <Totals playlists={playlists} />
    );

  return (
    <>
      <PageHeader
        title="Playlists"
        description={description}
        action={
          <AddPlaylistDialog
            triggerVariant={playlists !== null && playlists.length === 0 ? "secondary" : "primary"}
          />
        }
      />

      {/* Rendered in every state, so the message survives the reload that follows a
          delete, and so it can take the focus the deleted row leaves behind. */}
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p
          ref={noticeRef}
          tabIndex={-1}
          aria-live="polite"
          // On a phone the notice has its own line, above the Sort menu.
          className="min-w-0 rounded-control text-13 text-text max-md:basis-full"
        >
          {notice}
        </p>
        {sorted.length > 1 && (
          // Below 768px there are no column heads to click, so the same sort is a menu.
          <div className="ml-auto flex shrink-0 items-center gap-2 md:hidden">
            <label htmlFor={sortMenuId} className="type-label text-caption text-text-muted">
              Sort
            </label>
            <select
              id={sortMenuId}
              name="sort"
              value={sort?.key ?? ""}
              onChange={(event) => {
                const key = [...PLAYLIST_COLUMNS, "title" as const].find(
                  (candidate) => candidate === event.target.value,
                );
                setSort(key === undefined ? null : { key, direction: firstDirection(key) });
              }}
              className="h-8 rounded-control border border-border-strong bg-surface-2 px-2 text-13 text-text"
            >
              <option value="">Last read</option>
              <option value="title">Title</option>
              {PLAYLIST_COLUMNS.map((column) => (
                <option key={column} value={column}>
                  {SORT_MENU_LABELS[column]}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {state.status === "loading" && <PlaylistsSkeleton />}
      {state.status === "error" && (
        <ErrorState title="Could not load the playlists" error={state.error} onRetry={reload} />
      )}
      {playlists !== null && playlists.length === 0 && (
        <EmptyState action={<PastePlaylistForm />}>
          No playlists yet. Paste a SoundCloud playlist link and every track in it gets classified.
          Downloading needs a SoundCloud account:{" "}
          <Link href="/connect" className="text-text underline underline-offset-2 hover:text-info">
            connect one first
          </Link>
          .
        </EmptyState>
      )}
      {playlists !== null && playlists.length > 0 && (
        <div
          role="table"
          aria-label="Playlists"
          className="overflow-hidden rounded-panel border border-border bg-surface-1 text-13"
        >
          <HeaderRow sort={sort} onSort={onSort} />
          <div role="rowgroup">
            {sorted.map((playlist) => (
              <PlaylistRow
                key={playlist.id}
                playlist={playlist}
                focusAfterDelete={noticeRef}
                onDeleted={(removed) => {
                  setNotice(deletedMessage(playlist.title, removed));
                  refresh();
                }}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
