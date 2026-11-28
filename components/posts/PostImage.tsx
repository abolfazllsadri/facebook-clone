import Image from "next/image";
import ImageLightbox from "@/components/posts/ImageLightbox";

// Private images: the route needs a login, so they skip the public optimizer
export default function PostImage({ imageId }: { imageId: string }) {
  const src = `/api/images/${imageId}`;

  return (
    <ImageLightbox
      src={src}
      alt="Post photo"
      className="relative block aspect-4/3 max-h-125 w-full overflow-hidden bg-gray-100"
    >
      {/* Blurred copy fills the empty sides; decoration only */}
      <Image
        fill
        alt=""
        unoptimized
        aria-hidden
        src={src}
        className="scale-125 object-cover opacity-60 blur-2xl"
      />

      <Image
        fill
        unoptimized
        alt="Post image"
        src={src}
        className="z-10 object-contain"
      />
    </ImageLightbox>
  );
}
