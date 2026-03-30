import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { motion } from "motion/react";

const BIO_PARAGRAPHS = [
  "Translating big ideas into cinematic reality. Specializing in Ring Ceremonies, Weddings, Pre-wedding & Post-wedding shoots, Maternity, Rice Ceremonies, and Birthdays — I focus on the intersection of light, shadow, and human emotion.",
  "Based in Kolkata, available for projects worldwide.",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-[oklch(0.12_0.005_260)]">
      <div className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative overflow-hidden">
              <img
                src="/assets/uploads/00-019d3d61-19bb-706d-9484-883bf4df8835-1.jpg"
                alt="Imran Ali - Cinematographer"
                className="w-full max-h-[580px] object-cover object-top"
              />
              <div className="absolute inset-0 border border-border/30 pointer-events-none" />
            </div>
            <div className="absolute -bottom-5 -right-5 bg-primary text-primary-foreground p-5 text-center min-w-[90px]">
              <span className="font-display text-3xl font-bold block">6+</span>
              <span className="text-[10px] uppercase tracking-widest font-medium">
                Years
              </span>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">
              About Me
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-foreground mb-6">
              Imran
              <br />
              Ali
            </h2>

            <div className="space-y-4 text-muted-foreground text-sm md:text-base leading-relaxed font-light mb-8">
              {BIO_PARAGRAPHS.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10 border-t border-b border-border py-6">
              {[
                { value: "6+", label: "Years" },
                { value: "150+", label: "Projects" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <span className="font-display text-2xl md:text-3xl font-bold text-foreground block">
                    {stat.value}
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="flex items-center gap-2 uppercase tracking-widest text-xs font-semibold border-foreground/40 text-foreground hover:bg-foreground/10 rounded-none px-7 py-3 h-auto"
              data-ocid="about.secondary_button"
            >
              <Download size={14} />
              Download CV
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
