import { basePath, cn } from "@/lib/utils";
import { ProductArt } from "./product-art";

/** Фото реальной работы из /public/portfolio, а если его нет — иллюстрация. */
export function WorkImage({
  photo,
  kind,
  alt,
  className,
}: {
  photo?: string;
  kind: string;
  alt: string;
  className?: string;
}) {
  if (photo)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`${basePath}/portfolio/${photo}`}
        alt={alt}
        loading="lazy"
        width={736}
        height={552}
        className={cn("aspect-[4/3] w-full object-cover", className)}
      />
    );
  return <ProductArt kind={kind} className={cn("aspect-[4/3] w-full bg-gradient-to-br from-graphite to-ink p-4", className)} />;
}
