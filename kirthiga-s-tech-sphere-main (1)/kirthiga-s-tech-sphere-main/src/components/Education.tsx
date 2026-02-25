import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Trophy } from "lucide-react";

const Education = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="education" className="section-padding relative z-10">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">Education & Achievements</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass p-8 neon-border group hover:neon-glow transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap size={24} className="text-primary" />
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">B.Tech – Information Technology</h3>
            </div>
            <p className="text-muted-foreground mb-2">
              Vel Tech Multi Tech Dr. Rangarajan Dr. Sakunthala Engineering College
            </p>
            <p className="text-sm text-muted-foreground mb-3">2021 – 2025</p>
            <div className="inline-block px-4 py-1 rounded-full border border-primary/30 bg-primary/5">
              <span className="neon-text font-heading font-bold">CGPA: 7.87 / 10</span>
            </div>
          </motion.div>

          {/* Achievement */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="glass p-8 neon-border-purple group hover:neon-glow-purple transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center"
              >
                <Trophy size={24} className="text-accent" />
              </motion.div>
              <h3 className="font-heading text-xl font-bold text-foreground">1st Place – UI/UX Designing</h3>
            </div>
            <p className="neon-text-gold font-heading text-lg mb-2">OTT Platform Design</p>
            <p className="text-muted-foreground">Sai Ram Engineering College</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
