"use client";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useInView,
} from "framer-motion";
import { useRef, useState, useCallback } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Instagram,
  Send,
  MapPin,
  Clock,
  Globe,
  Phone,
  Mail,
  ChevronRight,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Custom Icons
const TiktokIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const TelegramIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.5 2.5 2.5 9.5l7 2.5L15.5 7l-6 6.5 6 3.5 3.5-8Z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const Contact = () => {
  const ref = useRef(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();
  const { scrollY } = useScroll();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const y = useTransform(scrollY, [0, 500], [0, -20]);
  const opacity = useTransform(scrollY, [0, 300, 500], [1, 0.98, 0.95]);
  const cursorX = useSpring(mouseX, { damping: 25, stiffness: 500 });
  const cursorY = useSpring(mouseY, { damping: 25, stiffness: 500 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      mouseX.set(x);
      mouseY.set(y);
    },
    [mouseX, mouseY],
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const SERVICE_ID = "service_ocbssjj";
    const TEMPLATE_ID = "template_wckxzcr";
    const PUBLIC_KEY = "ec_2OePgPn79mQ66f";

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          projectType: formData.projectType,
          message: formData.message,
        },
        PUBLIC_KEY,
      );
      toast({
        title: "Message Sent Successfully!",
        description:
          "Thank you for reaching out. I'll respond within 24 hours.",
      });
      setFormData({
        name: "",
        email: "",
        projectType: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        variant: "destructive",
        title: "Message Failed",
        description: "Unable to send message. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const dynamicGradient = useMotionTemplate`
    radial-gradient(
      600px circle at ${cursorX}% ${cursorY}%,
      rgba(212, 175, 55, 0.12) 0%,
      transparent 60%
    )
  `;

  const contactInfo = [
    {
      icon: MapPin,
      label: "Location",
      value: "Addis Ababa, Ethiopia",
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "Within 24 Hours",
    },
    {
      icon: Mail,
      label: "Email",
      value: "nigus.production@gmail.com",
    },
  ];

  const socialLinks = [
    {
      icon: LinkedInIcon,
      label: "LinkedIn",
      username: "nigus-production",
      url: "https://www.linkedin.com/in/nigus-production",
    },
    {
      icon: Instagram,
      label: "Instagram",
      username: "nigus.production",
      url: "https://www.instagram.com/nigus.production",
    },
    {
      icon: TiktokIcon,
      label: "TikTok",
      username: "nigus.production",
      url: "https://www.tiktok.com/@nigus.production",
    },
    {
      icon: TelegramIcon,
      label: "Telegram",
      username: "nigusu_production",
      url: "https://t.me/nigusu_production",
    },
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      username: "nigus.production",
      url: "https://wa.me/251920348215",
    },
  ];

  return (
    <section
      id="contact"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen py-28 bg-background overflow-hidden"
      style={{ y }}
    >
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: dynamicGradient, opacity }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5"
          >
            <span className="text-xs font-medium text-primary tracking-wider uppercase">
              Get in Touch
            </span>
          </motion.div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-4 tracking-tight">
            LET'S CREATE
            <br />
            <span className="text-primary">TOGETHER</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Have a project in mind? Let's bring it to life with cinematic
            excellence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* FORM - Takes 7 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-primary/10 bg-background/40 backdrop-blur-sm p-8 shadow-xl shadow-primary/5">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-1">Send a Message</h3>
                <p className="text-sm text-muted-foreground">
                  Fill in the form below and I'll get back to you
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Full Name"
                    value={formData.name}
                    required
                    className="h-12 bg-background/50 border-primary/10 focus:border-primary/30"
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <Input
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    required
                    className="h-12 bg-background/50 border-primary/10 focus:border-primary/30"
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
                <Select
                  value={formData.projectType}
                  onValueChange={(value) =>
                    setFormData({ ...formData, projectType: value })
                  }
                  required
                >
                  <SelectTrigger className="h-12 bg-background/50 border-primary/10 focus:border-primary/30">
                    <SelectValue placeholder="Project Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="commercial">Commercial</SelectItem>
                    <SelectItem value="music-video">Music Video</SelectItem>
                    <SelectItem value="short-film">Short Film</SelectItem>
                    <SelectItem value="documentary">Documentary</SelectItem>
                    <SelectItem value="event">Event Coverage</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="bg-background/50 border-primary/10 focus:border-primary/30 resize-none"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                />
                <Button
                  type="submit"
                  className="w-full h-14 text-base font-semibold group relative overflow-hidden"
                  disabled={isSubmitting}
                >
                  <span className="relative z-10 flex items-center">
                    {isSubmitting ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-primary/20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.5 }}
                  />
                </Button>
              </form>
            </div>
          </motion.div>

          {/* INFO - Takes 5 columns with creative styling */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Quick Info Cards - Creative Design */}
            <div className="grid gap-3">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="group relative rounded-xl border border-primary/10 bg-background/40 backdrop-blur-sm p-4 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 cursor-default overflow-hidden"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground font-medium tracking-wider uppercase">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold mt-0.5">
                        {item.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                  </div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Card - Highlighted Creative */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 }}
              className="relative rounded-xl border-2 border-primary/30 bg-gradient-to-br from-primary/10 to-primary/5 p-4 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden group"
            >
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-lg bg-primary/20 group-hover:bg-primary/30 transition-colors">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-primary font-medium tracking-wider uppercase">
                    WhatsApp
                  </p>
                  <p className="text-sm font-semibold">+251 92 034 8215</p>
                </div>
                <motion.a
                  href="https://wa.me/251920348215"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs font-medium bg-primary text-black rounded-lg hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Chat Now
                </motion.a>
              </div>
              <motion.div
                className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>

            {/* Social Links - Creative Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              <p className="text-xs font-medium text-muted-foreground tracking-wider uppercase mb-3">
                Connect With Me
              </p>
              <div className="grid grid-cols-5 gap-2">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-primary/10 bg-background/40 backdrop-blur-sm hover:border-primary/30 hover:bg-primary/5 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
                    aria-label={social.label}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="group-hover:scale-110 group-hover:text-primary transition-all duration-300" />
                    <span className="text-[9px] mt-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                      {social.label}
                    </span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
