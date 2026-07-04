import Image, { type ImageProps } from "next/image";

interface GradedImageProps extends Omit<ImageProps, "className"> {
  className?: string;
  grade?: "warm" | "ocean" | "sunset" | "default";
}

const gradeClass = {
  default: "photo-grade",
  warm: "photo-grade-warm",
  ocean: "photo-grade-ocean",
  sunset: "photo-grade-sunset",
};

export default function GradedImage({
  className = "",
  grade = "default",
  alt,
  ...props
}: GradedImageProps) {
  return (
    <Image
      alt={alt}
      className={`${gradeClass[grade]} ${className}`}
      {...props}
    />
  );
}
