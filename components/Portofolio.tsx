import Image from "next/image";

type MediaType = "image" | "video";

interface MediaItem {
  type: MediaType;
  src: string;
  alt: string;
  loop?: boolean;
  autoplay?: boolean;
  controls?: boolean;
  poster?: string;
  muted?: boolean;
}

const portfolioData: MediaItem[] = [
  {
    type: "image",
    src: "/decoration-1.webp",
    alt: "Dekorasi utama acara besar oleh Salt & Light di Jakarta",
  },
  {
    type: "image",
    src: "/decoration-2.webp",
    alt: "Detail penataan dekorasi panggung dan lighting Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-3.webp",
    alt: "Rangkaian bunga dan dekorasi meja tamu acara Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-4.webp",
    alt: "Dekorasi backdrop acara pernikahan dan korporat Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-5.webp",
    alt: "Konsep dekorasi ruang acara intimate bersama Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-6.webp",
    alt: "Tata dekorasi area masuk dan photobooth acara Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-7.webp",
    alt: "Penataan pencahayaan hangat dan dekorasi venue Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-8.webp",
    alt: "Detail dekorasi floral dan elemen artistik Salt & Light",
  },
  {
    type: "image",
    src: "/decoration-9.webp",
    alt: "Suasana dekorasi keseluruhan event produksi Salt & Light",
  },
  {
    type: "video",
    src: "/salt.mp4",
    alt: "Video montase dokumentasi acara Salt & Light Event Organizer",
    controls: false,
    autoplay: true,
    loop: true,
    muted: true,
  },
];

const PortofolioItem = ({ item }: { item: MediaItem }) => {
  const {
    type,
    src,
    alt,
    controls = true,
    loop = false,
    autoplay = false,
    poster,
    muted,
  } = item;

  const commonClasses = "object-cover w-full h-full";
  const hoverClasses =
    "group-hover:scale-105 transition-transform duration-500";

  return (
    <div className="relative w-full aspect-square overflow-hidden group cursor-pointer">
      {type === "image" ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`${commonClasses} ${hoverClasses}`}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      ) : (
        <video
          src={src}
          controls={controls}
          loop={loop}
          muted={muted ?? !controls}
          autoPlay={autoplay || !controls}
          playsInline
          poster={poster}
          aria-label={alt}
          className={`${commonClasses} ${hoverClasses}`}
        />
      )}
    </div>
  );
};

export default function PortofolioPage() {
  return (
    <section
      id="portfolio"
      className="min-h-screen bg-primary/50 py-20 px-6 md:px-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-2">
        <div className="mb-16 md:text-left">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            PORTOFOLIO KAMI
          </h2>
          <p className="italic text-gray-700 max-w-2xl mx-auto md:mx-0">
            From grand celebrations to intimate gatherings — explore the
            artistry, creativity, and passion behind every Salt &amp; Light
            event.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <PortofolioItem item={portfolioData[0]} />

          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <PortofolioItem item={portfolioData[1]} />
            <PortofolioItem item={portfolioData[2]} />
            <PortofolioItem item={portfolioData[3]} />
            <PortofolioItem item={portfolioData[4]} />
          </div>

          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <PortofolioItem item={portfolioData[5]} />
            <PortofolioItem item={portfolioData[6]} />
            <PortofolioItem item={portfolioData[7]} />
            <PortofolioItem item={portfolioData[8]} />
          </div>

          <PortofolioItem item={portfolioData[9]} />
        </div>
      </div>
    </section>
  );
}
