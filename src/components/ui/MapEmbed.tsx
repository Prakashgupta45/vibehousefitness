import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { business } from "../../data/site";
import { cn } from "../../utils/cn";

/** Lazy Google Map of the gym with a loading state. The wrapper classes set its size. */
export function MapEmbed({ title, className }: { title: string; className?: string }) {
  const [ready, setReady] = useState(false);

  return (
    <div className={cn("relative overflow-hidden border border-bone/12 bg-char", className)}>
      {!ready && (
        <div role="status" className="absolute inset-0 flex items-center justify-center gap-3 text-sm text-ash">
          <LoaderCircle aria-hidden className="size-4 animate-spin text-ember" />
          Loading map
        </div>
      )}
      <iframe
        title={title}
        src={business.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        onLoad={() => setReady(true)}
        className="map-dark absolute inset-0 size-full border-0"
      />
    </div>
  );
}
