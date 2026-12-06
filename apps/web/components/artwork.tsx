import { safeHref } from "@/lib/format";
import { cn } from "@/lib/utils";

const SIZES = {
  /** 32px: track rows. */
  sm: { box: "size-8", pixels: 32 },
  /** 40px: playlist rows. */
  md: { box: "size-10", pixels: 40 },
} as const;

interface ArtworkProps {
  url: string | null;
  size?: keyof typeof SIZES;
}

/**
 * A cover, cut as a record: round, with a spindle hole. Without artwork it is a blank
 * white label of the same size.
 */
export function Artwork({ url, size = "sm" }: ArtworkProps) {
  const src = safeHref(url);
  const { box, pixels } = SIZES[size];
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-full ring-1 ring-border-strong",
        box,
        src === undefined && "disc-blank",
      )}
    >
      {src !== undefined && (
        // A plain <img>: these are remote SoundCloud CDN images that next/image would have
        // to fetch and re-encode server-side for a thumbnail this small.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          width={pixels}
          height={pixels}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="size-full bg-surface-2 object-cover"
        />
      )}
      <span className="absolute inset-0 m-auto size-1.5 rounded-full bg-bg ring-1 ring-bg/40" />
    </span>
  );
}
