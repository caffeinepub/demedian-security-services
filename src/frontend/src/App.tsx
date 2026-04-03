import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import {
  Award,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Crosshair,
  Factory,
  Home,
  Loader2,
  MapPin,
  Menu,
  Phone,
  Shield,
  Star,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { backendInterface } from "./backend";
import { useActor } from "./hooks/useActor";

const HERO_IMAGE =
  "/assets/uploads/whatsapp_image_2026-03-28_at_15.12.12-019d33eb-4dee-77da-9e24-f397754114ce-1.jpeg";
const OWNER_IMAGE =
  "/assets/uploads/whatsapp_image_2026-03-28_at_15.13.17-019d33eb-4df6-721b-a771-20ed803e3f46-2.jpeg";
const BADGE_IMAGE =
  "/assets/whatsapp_image_2026-04-03_at_18.16.30-019d5362-7f6e-72b3-bcfb-759a65032551.jpeg";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: Shield,
    title: "Office Security",
    description:
      "Professional security guards for corporate offices, ensuring safe premises and controlled access 24/7.",
  },
  {
    icon: Users,
    title: "Bouncer Services",
    description:
      "Trained bouncers for clubs, restaurants, and venues to manage crowd control and maintain order.",
  },
  {
    icon: Crosshair,
    title: "Armed Security Guards",
    description:
      "Licensed armed guards for high-risk environments requiring the highest level of protection.",
  },
  {
    icon: CalendarCheck,
    title: "Event Security",
    description:
      "Comprehensive security planning and deployment for events of all sizes across Agra.",
  },
  {
    icon: Home,
    title: "Residential Security",
    description:
      "Dedicated guards for apartments, villas, and gated communities for complete peace of mind.",
  },
  {
    icon: Factory,
    title: "Industrial Security",
    description:
      "Specialized guards for factories, warehouses, and industrial facilities to protect assets.",
  },
];

const TESTIMONIALS = [
  {
    name: "Rajesh Agarwal",
    role: "Factory Owner, Agra",
    rating: 5,
    review:
      "Demedian Security Services has been guarding our factory for 3 years. Their team is professional, always punctual, and extremely vigilant. We feel completely safe with them.",
  },
  {
    name: "Priya Sharma",
    role: "Event Organizer, UP",
    rating: 5,
    review:
      "We hired DSS for our large cultural event in Agra. Their coordination was outstanding. Every guest felt secure and the event ran without a single incident.",
  },
  {
    name: "Suresh Kumar Gupta",
    role: "Residential Society Manager",
    rating: 5,
    review:
      "Our society has been using Demedian Security Services since 2021. Anil Sharma ensured a smooth onboarding. The guards are well-trained, uniformed, and very respectful.",
  },
];

const FAQS = [
  {
    question: "Do security guards at Demedian Security Services have uniforms?",
    answer:
      "Yes, all Demedian Security Services guards are provided with proper uniforms for easy identification and professional appearance on-site.",
  },
  {
    question:
      "How many years of experience does Demedian Security Services have?",
    answer:
      "Established in 2009, Demedian Security Services has 17+ years of experience providing quality security services across Agra and Uttar Pradesh.",
  },
  {
    question: "What services are offered by Demedian Security Services?",
    answer:
      "We offer Bouncer Services, Office Security, Armed Security Services, Event Security, Residential Security, and Industrial Security.",
  },
  {
    question: "Is it safe to outsource security services?",
    answer:
      "Yes, completely safe when done with a reputed company like Demedian Security Services, rated 5 stars by clients. We are licensed, trained, and verified.",
  },
  {
    question: "Does Demedian Security Services provide guards for events?",
    answer:
      "Yes, we provide trained personnel for all types of events including weddings, corporate events, and public gatherings. Contact us for custom event security plans.",
  },
];

function StarRating({ count }: { count: number }) {
  const stars = ["1", "2", "3", "4", "5"].slice(0, count);
  return (
    <div className="flex gap-0.5">
      {stars.map((s) => (
        <Star key={s} className="w-4 h-4 fill-gold text-gold" />
      ))}
    </div>
  );
}

function Header({ isScrolled }: { isScrolled: boolean }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-navy shadow-lg" : "bg-navy/95"
      }`}
      data-ocid="header.panel"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a
            href="#home"
            className="flex items-center gap-3"
            data-ocid="nav.link"
          >
            <img
              src={BADGE_IMAGE}
              alt="DSS Logo"
              className="w-10 h-10 lg:w-12 lg:h-12 object-contain rounded"
            />
            <div className="leading-tight">
              <div className="text-white font-bold text-base lg:text-lg tracking-wide">
                DEMEDIAN
              </div>
              <div className="text-gold text-xs font-semibold tracking-widest uppercase">
                Security Services
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-gold text-sm font-medium tracking-wide transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="hidden lg:block"
              data-ocid="nav.primary_button"
            >
              <Button className="bg-gold hover:bg-gold-dark text-navy font-bold px-5 py-2 text-sm">
                Get a Quote
              </Button>
            </a>
            <button
              className="lg:hidden text-white p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.toggle"
              type="button"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy-dark border-t border-white/10"
          >
            <nav className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white/80 hover:text-gold py-2 text-sm font-medium border-b border-white/10 transition-colors"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              <Button
                className="bg-gold hover:bg-gold-dark text-navy font-bold w-full mt-2"
                onClick={() => {
                  setMobileOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                data-ocid="nav.primary_button"
              >
                Get a Quote
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-navy overflow-hidden"
      data-ocid="hero.section"
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, oklch(0.76 0.115 87) 0, oklch(0.76 0.115 87) 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                Trusted Since 2009
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase leading-tight tracking-tight mb-6">
              YOUR SAFETY IS <span className="text-gold">OUR PRIORITY</span>
            </h1>
            <p className="text-white/70 text-base lg:text-lg leading-relaxed mb-8 max-w-lg">
              Demedian Security Services — Agra&#39;s trusted security partner
              with 17+ years of excellence. From office security to armed
              guards, we protect what matters most.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#contact" data-ocid="hero.primary_button">
                <Button className="bg-gold hover:bg-gold-dark text-navy font-bold px-8 py-3 text-base">
                  Get Protected Now <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </a>
              <a href="#services" data-ocid="hero.secondary_button">
                <Button
                  variant="outline"
                  className="border-white/40 text-white hover:bg-white/10 hover:text-white px-8 py-3 text-base bg-transparent"
                >
                  Our Services
                </Button>
              </a>
            </div>
            <div className="flex flex-wrap gap-8">
              {[
                { value: "17+", label: "Years Experience" },
                { value: "500+", label: "Clients Served" },
                { value: "5.0★", label: "Client Rating" },
                { value: "24/7", label: "Available" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-extrabold text-gold">
                    {stat.value}
                  </div>
                  <div className="text-white/60 text-xs font-medium tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gold/20 rounded-2xl blur-2xl" />
              <img
                src={HERO_IMAGE}
                alt="Demedian Security Guards"
                className="relative rounded-2xl w-full max-w-md lg:max-w-xl object-cover shadow-2xl"
                style={{ maxHeight: "520px" }}
              />
              <div className="absolute -bottom-4 -left-4 bg-navy border border-gold/30 rounded-xl p-4 flex items-center gap-3 shadow-xl">
                <img
                  src={BADGE_IMAGE}
                  alt="DSS"
                  className="w-12 h-12 object-contain rounded"
                />
                <div>
                  <div className="text-white font-bold text-sm">
                    DSS Certified
                  </div>
                  <div className="text-gold text-xs">
                    Licensed &amp; Trained
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-background"
      data-ocid="services.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              What We Offer
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
            Our Security Services
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Comprehensive security solutions tailored to protect your business,
            home, and events.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`services.item.${i + 1}`}
            >
              <div className="bg-card rounded-xl p-7 shadow-card hover:shadow-lg transition-shadow duration-300 h-full border border-border group">
                <div className="w-14 h-14 bg-gold/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors">
                  <service.icon className="w-7 h-7 text-gold" />
                </div>
                <h3 className="font-bold text-navy text-lg mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-navy"
      data-ocid="about.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-gold/20 rounded-2xl blur-xl" />
              <img
                src={OWNER_IMAGE}
                alt="Anil Sharma - Founder"
                className="relative rounded-2xl object-cover shadow-2xl w-72 sm:w-80"
                style={{ maxHeight: "420px" }}
              />
              <div className="absolute -bottom-5 -right-5 bg-gold text-navy font-bold text-sm rounded-xl px-5 py-3 shadow-lg">
                <Award className="inline w-4 h-4 mr-1" />
                17+ Years
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-xs font-semibold tracking-widest uppercase">
                Meet Our Founder
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
              Anil Sharma
            </h2>
            <p className="text-gold font-semibold mb-6">
              Founder &amp; Director, Demedian Security Services
            </p>
            <p className="text-white/70 leading-relaxed mb-5">
              With over 17 years of dedication to the security industry, Anil
              Sharma founded Demedian Security Services in 2009 with a vision to
              provide Agra with world-class, reliable security solutions. Under
              his leadership, DSS has grown into one of the most trusted
              security agencies in Uttar Pradesh.
            </p>
            <p className="text-white/70 leading-relaxed mb-8">
              His hands-on approach, commitment to rigorous training standards,
              and focus on client satisfaction have made Demedian Security
              Services the go-to choice for corporates, residential societies,
              and event organizers alike.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                "Licensed & Certified Agency",
                "Uniformed Professional Guards",
                "24/7 Service Availability",
                "Quick Response Team",
              ].map((text) => (
                <div key={text} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-white/80 text-sm">{text}</span>
                </div>
              ))}
            </div>

            <a href="tel:+919536657184" data-ocid="about.primary_button">
              <Button className="bg-gold hover:bg-gold-dark text-navy font-bold">
                <Phone className="w-4 h-4 mr-2" /> Call Anil Sharma
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section
      className="py-20 lg:py-28 bg-background"
      data-ocid="testimonials.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Client Reviews
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
            What Our Clients Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            <StarRating count={5} />
            <span className="text-navy font-bold">5.0</span>
            <span className="text-muted-foreground text-sm">
              · 4+ verified reviews
            </span>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`testimonials.item.${i + 1}`}
            >
              <div className="bg-card border border-border rounded-xl p-7 shadow-card h-full flex flex-col">
                <StarRating count={t.rating} />
                <p className="text-foreground/80 text-sm leading-relaxed my-5 flex-1">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-bold text-navy">{t.name}</div>
                  <div className="text-muted-foreground text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-secondary/40"
      data-ocid="faq.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Got Questions?
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {([FAQS.slice(0, 3), FAQS.slice(3)] as (typeof FAQS)[]).map(
            (col, ci) => (
              <motion.div
                key={ci === 0 ? "col-first" : "col-second"}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ci * 0.1 }}
              >
                <Accordion type="single" collapsible className="space-y-3">
                  {col.map((faq, fi) => (
                    <AccordionItem
                      key={faq.question}
                      value={`faq-${ci}-${fi}`}
                      className="bg-card border border-border rounded-xl px-5 shadow-xs"
                      data-ocid={`faq.item.${ci * 3 + fi + 1}`}
                    >
                      <AccordionTrigger className="text-navy font-semibold text-sm hover:no-underline text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

function ContactSection({ actor }: { actor: backendInterface | null }) {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const mutation = useMutation({
    mutationFn: async (data: FormState) => {
      if (!actor)
        throw new Error("Service unavailable. Please call us directly.");
      return actor.submitEnquiry(
        data.name,
        data.phone,
        data.email,
        data.service,
        data.message,
      );
    },
    onSuccess: () => {
      toast.success("Enquiry submitted! We will contact you shortly.");
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
    },
    onError: (err: Error) => {
      toast.error(err?.message || "Failed to submit. Please call us directly.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      toast.error("Please fill in Name, Phone, and Service fields.");
      return;
    }
    mutation.mutate(form);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-navy"
      data-ocid="contact.section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-xs font-semibold tracking-widest uppercase">
              Reach Out
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            GET SECURED TODAY
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Contact us for a free consultation and customized security solution.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1 space-y-6"
            data-ocid="contact.panel"
          >
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-white font-bold text-lg mb-5">
                Contact Information
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-gold text-xs font-semibold tracking-wide mb-1">
                      ADDRESS
                    </div>
                    <p className="text-white/70 text-sm leading-relaxed">
                      37A/272f, Near Kali Mata Mandir,
                      <br />
                      Durga Nagar Nagala Padi,
                      <br />
                      Dayal Bagh Road, Dayal Bagh,
                      <br />
                      Agra - 282005, Uttar Pradesh
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-gold text-xs font-semibold tracking-wide mb-1">
                      PHONE
                    </div>
                    <a
                      href="tel:+919536657184"
                      className="text-white/80 hover:text-gold transition-colors text-sm"
                    >
                      +91 95366 57184
                    </a>
                    <div className="text-white/50 text-xs">
                      Anil Sharma (Owner)
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-gold text-xs font-semibold tracking-wide mb-1">
                      WORKING HOURS
                    </div>
                    <div className="text-white/80 text-sm font-medium">
                      Open 24 Hours
                    </div>
                    <div className="text-white/50 text-xs">7 Days a Week</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/10">
              <iframe
                title="Demedian Security Services Location"
                src="https://maps.google.com/maps?q=Dayal+Bagh,+Agra,+Uttar+Pradesh&output=embed"
                width="100%"
                height="200"
                style={{ border: 0, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/10 rounded-xl p-6 lg:p-8 space-y-5"
              data-ocid="contact.modal"
            >
              <h3 className="text-white font-bold text-lg mb-2">
                Send an Enquiry
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-white/70 text-sm">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, name: e.target.value }))
                    }
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold"
                    data-ocid="contact.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-white/70 text-sm">
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, phone: e.target.value }))
                    }
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold"
                    data-ocid="contact.input"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white/70 text-sm">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, email: e.target.value }))
                    }
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold"
                    data-ocid="contact.input"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-white/70 text-sm">
                    Service Required *
                  </Label>
                  <Select
                    value={form.service}
                    onValueChange={(v) =>
                      setForm((p) => ({ ...p, service: v }))
                    }
                  >
                    <SelectTrigger
                      className="bg-white/10 border-white/20 text-white"
                      data-ocid="contact.select"
                    >
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                    <SelectContent>
                      {SERVICES.map((s) => (
                        <SelectItem key={s.title} value={s.title}>
                          {s.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white/70 text-sm">
                  Message
                </Label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your security requirements..."
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-gold resize-none"
                  data-ocid="contact.textarea"
                />
              </div>

              {mutation.isSuccess && (
                <div
                  className="flex items-center gap-2 text-green-400 text-sm"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Enquiry submitted! We will reach out soon.
                </div>
              )}

              <Button
                type="submit"
                disabled={mutation.isPending}
                className="bg-gold hover:bg-gold-dark text-navy font-bold w-full py-3 text-base"
                data-ocid="contact.submit_button"
              >
                {mutation.isPending ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry <ChevronRight className="ml-1 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-dark text-white" data-ocid="footer.section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={BADGE_IMAGE}
                alt="DSS"
                className="w-12 h-12 object-contain rounded"
              />
              <div>
                <div className="font-bold text-lg">
                  DEMEDIAN SECURITY SERVICES
                </div>
                <div className="text-gold text-xs tracking-widest">
                  PROTECTING LIVES SINCE 2009
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Agra&apos;s trusted security partner offering professional,
              licensed security personnel for all protection needs — 24 hours a
              day, 7 days a week.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase text-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm tracking-widest uppercase text-gold mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a
                    href="#services"
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                    data-ocid="footer.link"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            &copy; {year} Demedian Security Services. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold/60 hover:text-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { actor } = useActor();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-poppins">
      <Toaster position="top-right" richColors />
      <Header isScrolled={isScrolled} />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection actor={actor} />
      </main>
      <Footer />
    </div>
  );
}
