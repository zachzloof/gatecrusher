"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addedPlaylistPath, submitPlaylist } from "@/lib/add-playlist";
import { addPlaylistRequestSchema } from "@/lib/api-schemas";

type Outcome = { kind: "idle" } | { kind: "submitting" } | { kind: "error"; message: string };

/**
 * The paste field of the empty Playlists page: the first playlist is added right where
 * the list will be, without opening the dialog first.
 */
export function PastePlaylistForm() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [outcome, setOutcome] = useState<Outcome>({ kind: "idle" });
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const messageId = useId();
  const submitting = outcome.kind === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (submitting) return;

    const parsed = addPlaylistRequestSchema.safeParse({ url });
    if (!parsed.success) {
      setOutcome({
        kind: "error",
        message: parsed.error.issues[0]?.message ?? "Enter a SoundCloud playlist URL.",
      });
      // Back to the field the message is about.
      inputRef.current?.focus();
      return;
    }
    setOutcome({ kind: "submitting" });
    const result = await submitPlaylist(parsed.data.url);
    if (!result.ok) {
      setOutcome({ kind: "error", message: result.message });
      return;
    }
    router.push(addedPlaylistPath(result.playlist));
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(event)}
      noValidate
      className="mx-auto mt-4 grid w-full max-w-xl gap-2 text-left"
    >
      <label htmlFor={inputId} className="sr-only">
        SoundCloud playlist link
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Input
          ref={inputRef}
          id={inputId}
          name="url"
          type="url"
          inputMode="url"
          autoComplete="off"
          spellCheck={false}
          placeholder="soundcloud.com/artist/sets/name"
          className="font-mono text-13"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            if (!submitting) setOutcome({ kind: "idle" });
          }}
          disabled={submitting}
          aria-invalid={outcome.kind === "error"}
          aria-describedby={messageId}
        />
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Reading…" : "Read playlist"}
        </Button>
      </div>
      <div id={messageId} aria-live="polite" className="text-13">
        {outcome.kind === "error" && (
          <p role="alert" className="text-danger">
            {outcome.message}
          </p>
        )}
        {submitting && (
          <p className="text-text-muted">
            Reading the playlist from SoundCloud. Long playlists take a few seconds.
          </p>
        )}
      </div>
    </form>
  );
}
