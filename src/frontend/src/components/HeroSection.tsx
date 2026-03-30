import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{
        backgroundImage: `url('/assets/uploads/01-019d3d91-0389-707b-8dd8-c3be025b97b7-1.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Gradient fade to dark at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 section-padding w-full">
        <motion.div
          className="max-w-2xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
        >
          {/* Eyebrow */}
          <motion.p
            className="text-sm uppercase tracking-[0.35em] text-muted-foreground mb-6 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Imran Ali — Freelance Cinematographer
          </motion.p>

          {/* Headline */}
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold uppercase leading-[1.05] tracking-tight text-foreground mb-6">
            Visual
            <br />
            Storytelling
            <br />
            <span className="text-muted-foreground">&amp; Cinematography</span>
          </h1>

          {/* Subtext */}
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-md leading-relaxed font-light">
            Translating life's biggest moments into cinematic reality — every
            frame a story.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => handleScroll("#works")}
              className="flex items-center gap-2 uppercase tracking-widest text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-7 py-3 h-auto"
              data-ocid="hero.primary_button"
            >
              <Play size={14} fill="currentColor" />
              Watch Showreel
            </Button>
            <Button
              variant="outline"
              onClick={() => handleScroll("#contact")}
              className="uppercase tracking-widest text-xs font-semibold border-foreground/40 text-foreground hover:bg-foreground/10 rounded-none px-7 py-3 h-auto"
              data-ocid="hero.secondary_button"
            >
              Get in Touch
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Scroll
        </span>
        <motion.div
          className="w-px h-12 bg-muted-foreground/50"
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.8,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </section>
  );
}
