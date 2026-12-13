import { asset } from "@/lib/asset";
import images from "@/data/images.json";
import type { ImageKey } from "@/data/content";

type Props = {
  name: ImageKey;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

type Entry = { w: number; h: number; widths: number[]; placeholder: string };
const manifest = images as Record<ImageKey, Entry>;

const srcset = (name: string, widths: number[], ext: string) =>
  widths.map((w) => `${asset(`img/${name}-${w}.${ext}`)} ${w}w`).join(", ");

/** Responsive AVIF/WebP picture with a blurred inline placeholder and fixed aspect ratio. */
export default function Img({ name, alt, sizes, className, priority }: Props) {
  const img = manifest[name];
  const largest = img.widths[img.widths.length - 1];
  return (
    <picture>
      <source type="image/avif" srcSet={srcset(name, img.widths, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcset(name, img.widths, "webp")} sizes={sizes} />
      <img
        src={asset(`img/${name}-${largest}.webp`)}
        alt={alt}
        width={img.w}
        height={img.h}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        // @ts-expect-error fetchpriority is valid HTML but missing from React 18 types
        fetchpriority={priority ? "high" : "auto"}
        className={className}
        style={{ backgroundImage: `url(${img.placeholder})`, backgroundSize: "cover" }}
      />
    </picture>
  );
}
