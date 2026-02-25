import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "kirthipalani72@gmail.com",
    href: "mailto:kirthipalani72@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9025261197",
    href: "tel:+919025261197",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Kirthi Palani",
    href: "https://www.linkedin.com/in/kirthi-palani-344689290",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, Tamil Nadu",
    href: "https://www.google.com/maps/place/Chennai,+Tamil+Nadu",
  },
];

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="contact" className="section-padding relative z-10">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">Get In Touch</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.label === "LinkedIn" || c.label === "Location" ? "_blank" : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="glass p-6 neon-border flex items-center gap-4 group hover:neon-glow transition-all duration-300 cursor-pointer"
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors animate-bounce-subtle">
                <c.icon size={22} className="text-primary group-hover:drop-shadow-[0_0_8px_hsl(185_100%_50%/0.6)] transition-all" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-heading">{c.label}</p>
                <p className="text-foreground font-heading font-semibold">{c.value}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-20 pt-8 border-t border-border"
        >
          <p className="text-muted-foreground text-sm font-heading">
            © 2025 Kirthiga Palaniyappan. Crafted with passion for technology and teaching.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
