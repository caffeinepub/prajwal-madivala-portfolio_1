import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContact } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function ContactSection() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const { mutateAsync, isPending } = useSubmitContact();

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await mutateAsync({
        ...form,
        timestamp: BigInt(Date.now() * 1000000),
      });
      toast.success("Message sent! I'll get back to you soon. 🎉");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`section-hidden ${isVisible ? "section-visible" : ""}`}
        >
          <div className="text-center mb-16">
            <p className="text-primary text-xs font-bold tracking-[0.3em] uppercase mb-3">
              Get In Touch
            </p>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Let's create something amazing
              <br />
              <span className="text-primary">for your brand</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-5 gap-12 items-start">
            {/* Left: contact info */}
            <div className="lg:col-span-2 space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                Have a project in mind? Whether it's a logo, branding kit, or
                social media graphics — let's connect and bring your vision to
                life.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:prajwalmadivala6@gmail.com"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary transition-all duration-200 group"
                  data-ocid="contact.link"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      prajwalmadivala6@gmail.com
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+919136755366"
                  className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary transition-all duration-200 group"
                  data-ocid="contact.link"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      +91 91367 55366
                    </p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919136755366"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl border transition-all duration-200 group"
                  style={{
                    borderColor: "oklch(0.75 0.19 150 / 0.4)",
                    background: "oklch(0.75 0.19 150 / 0.05)",
                  }}
                  data-ocid="contact.button"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.75 0.19 150 / 0.15)" }}
                  >
                    <MessageCircle
                      className="w-5 h-5"
                      style={{ color: "oklch(0.75 0.19 150)" }}
                    />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">WhatsApp</p>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: "oklch(0.75 0.19 150)" }}
                    >
                      Chat on WhatsApp →
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-3 p-8 rounded-2xl border border-border bg-card space-y-5"
              data-ocid="contact.modal"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="bg-background"
                    data-ocid="contact.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="bg-background"
                    data-ocid="contact.input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </Label>
                <Input
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What do you need designed?"
                  className="bg-background"
                  data-ocid="contact.input"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium">
                  Message <span className="text-destructive">*</span>
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your project, goals, and timeline..."
                  rows={5}
                  className="bg-background resize-none"
                  data-ocid="contact.textarea"
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-semibold text-sm bg-primary text-primary-foreground hover:scale-[1.02] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ boxShadow: "0 0 20px oklch(0.84 0.13 205 / 0.3)" }}
                data-ocid="contact.submit_button"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
