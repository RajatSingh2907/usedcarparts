"use client";

import { useState } from "react";

type BrandVehicleImageProps = {
  src: string;
  fallbackSrc: string;
  alt: string;
};

export default function BrandVehicleImage({ src, fallbackSrc, alt }: BrandVehicleImageProps) {
  const [imageSrc, setImageSrc] = useState(src);

  return (
    // External brand photos are intentionally loaded as a native image so redirects
    // or temporary provider failures do not trigger Next Image runtime errors.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSrc}
      alt={alt}
      className="h-full w-full object-cover"
      loading="lazy"
      onError={() => {
        if (imageSrc !== fallbackSrc) {
          setImageSrc(fallbackSrc);
        }
      }}
    />
  );
}
