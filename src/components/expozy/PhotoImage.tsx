import { media, type Photo } from "./content";

export default function PhotoImage({ photo, priority = false }: { photo: Photo; priority?: boolean }) {
  return (
    <img
      src={media(photo.file)}
      alt={photo.alt}
      style={{ objectPosition: photo.position }}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
