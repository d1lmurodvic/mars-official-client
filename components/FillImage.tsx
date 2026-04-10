import Image from "next/image";

type FillImageProps = {
  src: string;
  alt: string;
  sizes: string;
  preload?: boolean;
  priority?: boolean;
  className?: string;
};

export default function FillImage({
  src,
  alt,
  sizes,
  preload,
  priority = false,
  className = "",
}: FillImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      preload={preload ?? priority}
      sizes={sizes}
      quality={85}
      className={className}
    />
  );
}
