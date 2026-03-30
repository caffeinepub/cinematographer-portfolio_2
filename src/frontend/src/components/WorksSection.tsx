import { motion } from "motion/react";
import type React from "react";

const FEATURED_VIDEOS = [
  {
    label: "Pre Wedding",
    url: "https://www.instagram.com/reel/DG965K6S93H/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/pre-wedding-1.jpg",
    fullWidth: false,
  },
  {
    label: "Briddhi",
    url: "https://www.instagram.com/reel/DWWWSM_Elbp/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/briddhi.jpg",
    fullWidth: false,
  },
  {
    label: "Haldi",
    url: "https://www.instagram.com/reel/DWCDKJ9khg8/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/haldi.jpg",
    fullWidth: false,
  },
  {
    label: "Wedding",
    url: "https://www.instagram.com/reel/DVlCbINkqZa/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/wedding.jpg",
    fullWidth: true,
  },
  {
    label: "Pre Wedding",
    url: "https://www.instagram.com/reel/DVTKwZbElli/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/pre-wedding-2.jpg",
    fullWidth: false,
  },
  {
    label: "Wedding TSR",
    url: "https://www.instagram.com/reel/DVDcixykhSo/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/wedding-tsr.jpg",
    fullWidth: true,
  },
  {
    label: "Christian Wedding",
    url: "https://www.instagram.com/reel/DUGNFgrkts7/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    thumbnail: "/assets/thumbnails/christian-wedding.jpg",
    fullWidth: false,
  },
];

export default function WorksSection() {
  return (
    <section id="works" className="py-24 md:py-32 bg-[oklch(0.12_0.005_260)]">
      <div className="section-padding">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">
            Selected Projects
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-foreground">
            Featured Works
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6" data-ocid="works.list">
          {renderRows(FEATURED_VIDEOS)}
        </div>
      </div>
    </section>
  );
}

function renderRows(videos: typeof FEATURED_VIDEOS) {
  const rows: React.ReactElement[] = [];
  let gridBuffer: typeof FEATURED_VIDEOS = [];
  let globalIndex = 0;

  const flushGrid = () => {
    if (gridBuffer.length === 0) return;
    const buf = [...gridBuffer];
    const startIdx = globalIndex - buf.length;
    rows.push(
      <div
        key={`grid-${startIdx}`}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {buf.map((video, i) => (
          <VideoCard
            key={`${video.label}-${startIdx + i}`}
            video={video}
            index={startIdx + i}
          />
        ))}
      </div>,
    );
    gridBuffer = [];
  };

  for (const video of videos) {
    if (video.fullWidth) {
      flushGrid();
      rows.push(
        <VideoCard
          key={`${video.label}-${globalIndex}`}
          video={video}
          index={globalIndex}
          fullWidthRow
        />,
      );
    } else {
      gridBuffer.push(video);
    }
    globalIndex++;
  }
  flushGrid();

  return rows;
}

function VideoCard({
  video,
  index,
  fullWidthRow,
}: {
  video: { label: string; url: string; thumbnail: string; fullWidth: boolean };
  index: number;
  fullWidthRow?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.15 }}
      data-ocid={`works.item.${index + 1}`}
      className={fullWidthRow ? "max-w-2xl mx-auto w-full" : ""}
    >
      <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3">
        {video.label}
      </p>
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group block relative overflow-hidden rounded-sm border border-white/10"
        style={{ aspectRatio: "16 / 9" }}
      >
        {/* Thumbnail */}
        <img
          src={video.thumbnail}
          alt={video.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
        {/* Play button */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/10 border border-white/40 flex items-center justify-center backdrop-blur-sm group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
            <svg
              role="img"
              aria-label="Play"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-6 h-6 text-white ml-1"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="text-white/80 text-xs uppercase tracking-[0.2em] group-hover:text-white transition-colors duration-300">
            Watch on Instagram
          </span>
        </div>
      </a>
    </motion.div>
  );
}
