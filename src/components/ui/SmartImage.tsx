import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "../../utils/cn";
import { photo, photoSet } from "../../lib/images";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "id"> & {
  id: number;
  alt: string;
  /** Classes for the wrapper. It must define the box size. */
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
};

/** Responsive, lazy image with a loading shimmer, fade-in and graceful failure state. */
export function SmartImage({
  id,
  alt,
  className,
  imgClassName,
  sizes = "100vw",
  priority = false,
  ...rest
}: Props) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Covers images that finished loading from cache before React attached listeners.
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setState("ready");
  }, []);

  return (
    <div className={cn("relative overflow-hidden bg-coal", className)}>
      {state === "loading" && <div aria-hidden className="shimmer absolute inset-0" />}
      {state === "error" ? (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-char to-ink text-ash"
        >
          <ImageOff aria-hidden className="size-6" />
        </div>
      ) : (
        <img
          ref={ref}
          sizes={sizes}
          srcSet={photoSet(id)}
          src={photo(id, 1200)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
          className={cn(
            "absolute inset-0 size-full object-cover transition-[opacity,scale,filter] duration-700 ease-out",
            state === "ready" ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
          {...rest}
        />
      )}
    </div>
  );
}
