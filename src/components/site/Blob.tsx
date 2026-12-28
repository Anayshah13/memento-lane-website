import { BLOB_PATHS } from "./blobPaths";

type BlobProps = {
  shape: number;
  color: string;
  className?: string;
  /** Pops in when it scrolls into view. */
  pop?: boolean;
};

/** A soft amoeba shape. Decorative only. */
export function Blob({ shape, color, className = "", pop }: BlobProps) {
  return (
    <svg viewBox="0 0 400 400" data-m={pop ? "blob" : undefined} className={`pointer-events-none ${className}`} aria-hidden="true">
      <path d={BLOB_PATHS[shape % BLOB_PATHS.length]} fill={color} />
    </svg>
  );
}
