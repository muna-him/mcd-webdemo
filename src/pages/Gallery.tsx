import { useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Helmet } from "react-helmet-async";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function Lightbox({
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  if (images.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-[110] text-white/80 hover:text-white transition-colors cursor-pointer"
        aria-label="Close lightbox"
      >
        <X className="size-8" />
      </button>

      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 z-[110] text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="size-10" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 z-[110] text-white/80 hover:text-white transition-colors cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="size-10" />
          </button>
        </>
      )}

      <div
        className="relative max-w-[90vw] max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className="max-w-full max-h-[85vh] object-contain"
        />
        {images.length > 1 && (
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
            {currentIndex + 1} / {images.length}
          </p>
        )}
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);

  const { data, isLoading, isError } = trpc.gallery.list.useQuery({
    status: "published",
  });
  const albums = data?.items ?? [];

  const categories = [
    "All",
    ...new Set(albums.map((a) => a.category).filter(Boolean) as string[]),
  ];

  const filteredAlbums =
    selectedCategory === "All"
      ? albums
      : albums.filter((a) => a.category === selectedCategory);

  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setLightboxImages([]);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === 0 ? lightboxImages.length - 1 : lightboxIndex - 1
    );
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      lightboxIndex === lightboxImages.length - 1 ? 0 : lightboxIndex + 1
    );
  };

  useEffect(() => {
    if (isLoading) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal-gallery").forEach((el) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        });
      });
    });
    return () => ctx.revert();
  }, [isLoading]);

  if (isError) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-gray-900 mb-2">
            Unable to load content
          </p>
          <p className="text-gray-600 mb-4">
            Please check your connection and try again.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="text-primary underline hover:no-underline"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Gallery | Mcdavidson Technologies</title>
        <meta
          name="description"
          content="Browse our gallery of projects, events, and milestones from Mcdavidson Technologies."
        />
        <meta
          property="og:title"
          content="Gallery | Mcdavidson Technologies"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <section className="relative w-full min-h-[40vh] bg-[#06152D] flex items-center pt-[120px] px-[clamp(20px,4vw,60px)] pb-[60px]">
        <div className="max-w-[1400px] mx-auto">
          <p className="text-[11px] tracking-[0.24em] text-[#e67e22] uppercase mb-[18px]">
            Portfolio
          </p>
          <h1 className="text-[clamp(36px,5vw,72px)] font-normal tracking-[-0.03em] leading-[1.05] text-white">
            Our Gallery
          </h1>
          <p className="text-base leading-7 text-white/75 max-w-[600px] mt-4">
            Explore our collection of projects, events, and moments that define
            our journey.
          </p>
        </div>
      </section>

      <section className="bg-white px-[clamp(20px,4vw,60px)] pt-10 pb-5 border-b border-neutral-200">
        <div className="max-w-[1400px] mx-auto flex flex-wrap gap-3">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="shrink-0 w-[100px] h-9" />
            ))
          ) : (
            categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat!)}
                aria-label={`Filter by ${cat}`}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  "px-5 py-2 text-[13px] tracking-[0.08em] uppercase cursor-pointer font-[inherit] transition-all duration-[0.25s]",
                  selectedCategory === cat
                    ? "border border-[#e67e22] bg-[#e67e22] text-white"
                    : "border border-neutral-200 bg-transparent text-[#06152D]"
                )}
              >
                {cat}
              </button>
            ))
          )}
        </div>
      </section>

      <section className="bg-neutral-100 px-[clamp(20px,4vw,60px)] py-16">
        <div className="max-w-[1400px] mx-auto space-y-12">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-6 w-48" />
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <Skeleton key={j} className="aspect-[4/3] w-full" />
                  ))}
                </div>
              </div>
            ))
          ) : filteredAlbums.length === 0 ? (
            <div className="text-center py-20 px-5">
              <p className="text-xl text-[#06152D] mb-3">
                No gallery albums found
              </p>
              <p className="text-sm text-neutral-500">
                Check back later for new content.
              </p>
            </div>
          ) : (
            filteredAlbums.map((album) => {
              const images = (album.images as string[]) ?? [];
              const displayImages =
                images.length > 0
                  ? images
                  : album.coverImage
                    ? [album.coverImage]
                    : [];

              return (
                <div key={album.id} className="reveal-gallery">
                  <div className="mb-4">
                    <h2 className="text-xl font-medium text-[#06152D]">
                      {album.title}
                    </h2>
                    {album.description && (
                      <p className="text-sm text-neutral-500 mt-1">
                        {album.description}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {displayImages.map((url, index) => (
                      <button
                        key={`${album.id}-${index}`}
                        onClick={() => openLightbox(displayImages, index)}
                        className="group relative aspect-[4/3] overflow-hidden bg-neutral-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e67e22]"
                      >
                        <img
                          src={url}
                          alt={`${album.title} - ${index + 1}`}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}
