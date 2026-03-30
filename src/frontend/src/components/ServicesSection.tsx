import { Camera, Clapperboard, Film, Palette, Scissors } from "lucide-react";
import { motion } from "motion/react";

const SERVICES = [
  {
    id: 1,
    icon: Camera,
    title: "Cinematography",
    description:
      "Every event is a story waiting to be told. I capture weddings, ceremonies, and milestones with a refined visual language — light, movement, and emotion with precision.",
  },
  {
    id: 2,
    icon: Palette,
    title: "Color Grading",
    description:
      "A distinctive color palette transforms raw footage into a signature look. I deliver nuanced, film-inspired grades tailored to your story's tone.",
  },
  {
    id: 3,
    icon: Scissors,
    title: "Video Editing",
    description:
      "Seamless storytelling through precise cuts, pacing, and rhythm. Each edit is crafted to hold emotion and keep your audience completely immersed.",
  },
  {
    id: 4,
    icon: Clapperboard,
    title: "Cinematic Reels",
    description:
      "Short-form cinematic content designed for Instagram and YouTube — punchy, beautiful, and built to be shared.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="section-padding">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">
            What I Offer
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-foreground">
            Services
          </h2>
        </motion.div>

        {/* Services List — vertical centered like reference */}
        <div
          className="max-w-xl mx-auto flex flex-col items-center gap-16"
          data-ocid="services.list"
        >
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                className="group text-center w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-ocid={`services.item.${i + 1}`}
              >
                {/* Icon box */}
                <div className="inline-flex items-center justify-center w-16 h-16 border border-border text-muted-foreground group-hover:text-foreground group-hover:border-foreground/60 transition-all duration-300 mb-6">
                  <Icon size={24} strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-display text-base font-semibold uppercase tracking-[0.2em] text-foreground mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
