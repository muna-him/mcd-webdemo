import { useEffect, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Helmet } from "react-helmet-async";
import { trpc } from "@/providers/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  Sparkles,
  Maximize2,
  Eye,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function Lightbox({
  images,
  currentIndex,
  albumTitle,
  onClose,
  onPrev,
  onNext,
}: {
  images: string[];
  currentIndex: number;
  albumTitle?: string;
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-black/95 backdrop-blur-2xl p-4 sm:p-8 animate-in fade-in duration-300"
      onClick={onClose}
    >
      {/* Lightbox Header Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-between z-[110] pt-2 sm:pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-gold" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gold">Mcdavidson Showcase</p>
            {albumTitle && <p className="text-sm font-semibold text-white truncate max-w-md">{albumTitle}</p>}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-transform hover:scale-105 cursor-pointer"
          aria-label="Close viewer"
        >
          <X className="size-5" />
        </button>
      </div>

      {/* Main image container */}
      <div
        className="relative max-w-6xl max-h-[75vh] flex items-center justify-center my-auto w-full"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-2 sm:left-4 z-[110] w-12 h-12 rounded-full bg-black/50 hover:bg-gold hover:text-obsidian text-white border border-white/20 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-luxury"
            aria-label="Previous photo"
          >
            <ChevronLeft className="size-6" />
          </button>
        )}

        <div className="relative flex items-center justify-center max-w-[92vw] max-h-[82vh] overflow-hidden rounded-3xl border border-white/15 shadow-2xl bg-black/80 p-1 sm:p-2">
          <img
            src={images[currentIndex]}
            alt={`Gallery view ${currentIndex + 1}`}
            className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-2xl animate-in zoom-in-95 duration-300"
          />
        </div>

        {images.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-2 sm:right-4 z-[110] w-12 h-12 rounded-full bg-black/50 hover:bg-gold hover:text-obsidian text-white border border-white/20 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-luxury"
            aria-label="Next photo"
          >
            <ChevronRight className="size-6" />
          </button>
        )}
      </div>

      {/* Lightbox Footer Bar */}
      <div
        className="w-full max-w-6xl flex items-center justify-center pb-2 sm:pb-4"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs font-semibold tracking-wider">
            <span>{currentIndex + 1}</span>
            <span className="text-white/30">/</span>
            <span>{images.length} Photos</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [activeAlbumTitle, setActiveAlbumTitle] = useState<string>("");

  const { data, isLoading, isError } = trpc.gallery.list.useQuery({
    status: "published",
  });
  const albums = data?.items ?? [];

  const categories = [
    "All",
    ...Array.from(new Set(albums.map((a) => a.category).filter(Boolean) as string[])),
  ];

  const filteredAlbums =
    selectedCategory === "All"
      ? albums
      : albums.filter((a) => a.category === selectedCategory);

  const openLightbox = (images: string[], index: number, title?: string) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setActiveAlbumTitle(title || "");
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    setLightboxImages([]);
    setActiveAlbumTitle("");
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
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        });
      });
    });
    return () => ctx.revert();
  }, [isLoading, selectedCategory]);

  if (isError) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center bg-[hsl(40,20%,98%)] p-6">
        <div className="text-center bg-white p-8 rounded-3xl border border-border shadow-luxury max-w-md">
          <p className="text-lg font-bold text-neutral-900 mb-2">Unable to load gallery</p>
          <p className="text-xs text-neutral-500 mb-5">Please check your connection and try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian bg-gradient-to-r from-[#C5A355] to-[#F0D080] shadow-gold-glow"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Visual Gallery & Architectural Portfolio | Mcdavidson Technologies</title>
        <meta
          name="description"
          content="Explore high-definition architectural photography, completed luxury estates, construction phases, and structural milestones."
        />
        <meta
          property="og:title"
          content="Gallery | Mcdavidson Technologies"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* ─── Hero Header ─────────────────────────── */}
      <section className="relative w-full min-h-[46vh] bg-obsidian flex items-center pt-[130px] px-4 sm:px-8 pb-[60px] overflow-hidden">
        {/* Ambient atmospheric glow orbs */}
        <div
          aria-hidden
          className="absolute -top-32 -right-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(197,163,85,0.18) 0%, transparent 70%)" }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -left-32 w-[550px] h-[550px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.12) 0%, transparent 70%)" }}
        />

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-[0.2em] border border-gold/40 text-gold bg-gold/10 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Visual Portfolio
          </div>
          <h1 className="text-[clamp(36px,5.5vw,76px)] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-3xl">
            Architectural Mastery in <span className="gold-text">Pictures</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-2xl mt-4">
            Browse our curated collection of verified estate developments, structural engineering milestones, and interior finishing masterworks across Nigeria.
          </p>
        </div>
      </section>

      {/* ─── Category Filter Pills ───────────────── */}
      <section className="bg-white/95 backdrop-blur-md sticky top-16 z-30 px-4 sm:px-8 py-4 border-b border-border/80 shadow-xs">
        <div className="max-w-[1400px] mx-auto flex items-center gap-2 overflow-x-auto scrollbar-none py-1">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="shrink-0 w-28 h-9 rounded-full" />
            ))
          ) : (
            categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat!)}
                aria-label={`Filter by ${cat}`}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  "px-5 py-2 text-xs font-bold tracking-wider uppercase rounded-full cursor-pointer transition-all duration-300 shrink-0",
                  selectedCategory === cat
                    ? "bg-obsidian text-white shadow-md border border-obsidian"
                    : "bg-neutral-100 hover:bg-neutral-200/80 text-neutral-600 border border-transparent"
                )}
              >
                {cat}
              </button>
            ))
          )}
        </div>
      </section>

      {/* ─── Gallery Showcase Grid ───────────────── */}
      <section className="bg-[hsl(40,20%,98%)] px-4 sm:px-8 py-14 sm:py-20 min-h-[60vh]">
        <div className="max-w-[1400px] mx-auto space-y-16">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-4 cms-card p-6">
                <Skeleton className="h-7 w-64 rounded-lg" />
                <Skeleton className="h-4 w-96 rounded" />
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pt-2">
                  {Array.from({ length: 4 }).map((_, j) => (
                    <Skeleton key={j} className="aspect-[4/3] w-full rounded-2xl" />
                  ))}
                </div>
              </div>
            ))
          ) : filteredAlbums.length === 0 ? (
            <div className="text-center py-24 px-6 cms-card max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-4">
                <Images className="w-8 h-8 text-gold" />
              </div>
              <h2 className="text-xl font-bold text-neutral-900 mb-1.5">No photo albums listed</h2>
              <p className="text-xs text-neutral-500">
                Check back soon or explore our project listings for active developments.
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
                <div
                  key={album.id}
                  className="reveal-gallery cms-card p-6 sm:p-8 space-y-6 transition-all duration-300 hover:shadow-luxury"
                >
                  {/* Album Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/60">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="badge-gold text-[10px]">
                          {album.category || "Portfolio"}
                        </span>
                        <span className="text-xs text-neutral-400 font-medium">
                          {displayImages.length} photo{displayImages.length === 1 ? "" : "s"}
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                        {album.title}
                      </h2>
                      {album.description && (
                        <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-2xl leading-relaxed">
                          {album.description}
                        </p>
                      )}
                    </div>

                    <button
                      onClick={() => openLightbox(displayImages, 0, album.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wider"
                    >
                      <span>View Fullscreen</span>
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Album Photos Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                    {displayImages.map((url, index) => (
                      <button
                        key={`${album.id}-${index}`}
                        onClick={() => openLightbox(displayImages, index, album.title)}
                        className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900 border border-border/80 cursor-pointer shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        {/* Ambient blur layer */}
                        <img
                          src={url}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-40 pointer-events-none"
                        />
                        {/* Foreground Photo */}
                        <img
                          src={url}
                          alt={`${album.title} - photo ${index + 1}`}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.src = '/images/hero-bg.jpg';
                          }}
                          className="relative z-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        {/* Gradient overlay and zoom icon on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3.5">
                          <span className="text-xs font-semibold text-white/90 truncate">
                            Photo {index + 1} of {displayImages.length}
                          </span>
                          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                            <Eye className="w-4 h-4" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ─── Lightbox Modal ──────────────────────── */}
      {lightboxIndex !== null && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          albumTitle={activeAlbumTitle}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </>
  );
}
