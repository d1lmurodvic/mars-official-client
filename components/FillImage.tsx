import Image from "next/image";

type FillImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export default function FillImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
}: FillImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      quality={85}
      className={className}
    />
  );
}
