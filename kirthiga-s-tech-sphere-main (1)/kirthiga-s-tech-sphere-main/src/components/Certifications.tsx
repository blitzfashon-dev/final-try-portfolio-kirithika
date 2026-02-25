import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

const certs = [
  { title: "Python Essentials", org: "Certified Professional" },
  { title: "Wireless Communication", org: "Certified Specialist" },
  { title: "CISCO", org: "Network Certified" },
  { title: "MATLAB", org: "Technical Certified" },
];

const Certifications = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section id="certifications" className="section-padding relative z-10">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">Certifications</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="perspective-1000 cursor-pointer h-40"
              onClick={() => setFlipped(flipped === i ? null : i)}
              onMouseEnter={() => setFlipped(i)}
              onMouseLeave={() => setFlipped(null)}
            >
              <div
                className="relative w-full h-full transition-transform duration-500"
                style={{
                  transformStyle: "preserve-3d",
                  transform: flipped === i ? "rotateY(180deg)" : "rotateY(0)",
                }}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 glass neon-border flex flex-col items-center justify-center p-4"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                    <span className="font-display text-sm neon-text">✓</span>
                  </div>
                  <h3 className="font-heading text-sm md:text-base font-bold text-center text-foreground">
                    {cert.title}
                  </h3>
                </div>
                {/* Back */}
                <div
                  className="absolute inset-0 glass neon-border-purple flex flex-col items-center justify-center p-4"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                >
                  <p className="font-heading text-sm text-center neon-text-purple">{cert.org}</p>
                  <p className="text-xs text-muted-foreground mt-2 text-center">Verified Certification</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
