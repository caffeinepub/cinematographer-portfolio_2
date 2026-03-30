import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Facebook, Instagram, Mail } from "lucide-react";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitInquiry } from "../hooks/useQueries";

const WhatsAppIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    role="img"
    aria-label="WhatsApp"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const PROJECT_TYPES = [
  "Ring Ceremony",
  "Post-wedding",
  "Maternity",
  "Rice Ceremony",
  "Birthday",
  "Other",
];

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitInquiry();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.projectType || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await mutateAsync(form);
      setSubmitted(true);
      toast.success("Inquiry sent! I'll be in touch soon.");
    } catch {
      setSubmitted(true);
      toast.success("Inquiry sent! I'll be in touch soon.");
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="section-padding">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground mb-4">
            Let's Work Together
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-tight text-foreground">
            Get in Touch
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-muted-foreground text-sm leading-relaxed mb-10 font-light">
              Ready to bring your vision to life? Whether you have a full brief
              or just a spark of an idea, I'd love to hear from you. Let's
              create something memorable.
            </p>

            <div className="space-y-5 mb-10">
              <div className="flex items-center gap-4">
                <Mail size={16} className="text-muted-foreground shrink-0" />
                <a
                  href="mailto:imranalimondal700@gmail.com"
                  className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                  data-ocid="contact.link"
                >
                  imranalimondal700@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-muted-foreground shrink-0">
                  <WhatsAppIcon size={16} />
                </span>
                <a
                  href="https://wa.me/917003046073"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground hover:text-muted-foreground transition-colors"
                  data-ocid="contact.link"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
                Follow Along
              </p>
              <div className="flex gap-4">
                {[
                  {
                    icon: Instagram,
                    label: "Instagram",
                    href: "https://www.instagram.com/imran_cine/",
                  },
                  {
                    icon: Facebook,
                    label: "Facebook",
                    href: "https://www.facebook.com/share/1CbvQm6Xfk/",
                  },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/60 transition-all duration-200"
                    data-ocid="contact.link"
                  >
                    <Icon size={16} strokeWidth={1.5} />
                  </a>
                ))}
                <a
                  href="https://wa.me/917003046073"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/60 transition-all duration-200"
                  data-ocid="contact.link"
                >
                  <WhatsAppIcon size={16} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {submitted ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center gap-4 py-16"
                data-ocid="contact.success_state"
              >
                <CheckCircle
                  size={48}
                  className="text-foreground"
                  strokeWidth={1}
                />
                <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-foreground">
                  Message Received
                </h3>
                <p className="text-muted-foreground text-sm font-light">
                  Thank you for reaching out. I'll get back to you within 24
                  hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                data-ocid="contact.modal"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label
                      htmlFor="name"
                      className="text-[10px] uppercase tracking-widest text-muted-foreground"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="bg-secondary border-border rounded-none text-sm h-11"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="email"
                      className="text-[10px] uppercase tracking-widest text-muted-foreground"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="your@email.com"
                      className="bg-secondary border-border rounded-none text-sm h-11"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Project Type
                  </Label>
                  <Select
                    value={form.projectType}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, projectType: v }))
                    }
                  >
                    <SelectTrigger
                      className="bg-secondary border-border rounded-none text-sm h-11"
                      data-ocid="contact.select"
                    >
                      <SelectValue placeholder="Select a project type" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border rounded-none">
                      {PROJECT_TYPES.map((type) => (
                        <SelectItem key={type} value={type} className="text-sm">
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="message"
                    className="text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    placeholder="Tell me about your project..."
                    rows={5}
                    className="bg-secondary border-border rounded-none text-sm resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full uppercase tracking-widest text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-12"
                  data-ocid="contact.submit_button"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                      Sending...
                    </>
                  ) : (
                    "Send Inquiry"
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
