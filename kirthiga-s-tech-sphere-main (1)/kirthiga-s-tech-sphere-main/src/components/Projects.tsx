import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Cpu, Leaf, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import projectImg from "@/assets/project-harvest.jpg";

const Projects = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [expanded, setExpanded] = useState(false);
  const techs = ["IoT", "Raspberry Pi", "Python", "Sensors", "Embedded Systems"];

  return (
    <section id="projects" className="section-padding relative z-10">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass neon-border overflow-hidden group"
        >
          <div className="relative h-64 md:h-80 overflow-hidden">
            <img
              src={projectImg}
              alt="Harvest Defenders project"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex items-center gap-2 mb-2">
                <Leaf size={20} className="text-primary" />
                <Cpu size={20} className="text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground">
                Harvest Defenders – Safeguarding Crops from Wildlife
              </h3>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-4">
              {techs.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-xs font-heading rounded-full border border-primary/30 bg-primary/5 text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              A project focused on protecting crops and food plants from animals and birds using IoT-based monitoring systems.
            </p>

            <motion.div
              initial={false}
              animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              className="overflow-hidden"
            >
              <p className="text-muted-foreground leading-relaxed pt-4">
                Leveraging Raspberry Pi and sensor networks, the system detects wildlife intrusions in real-time
                and triggers deterrent mechanisms, providing farmers with an automated, cost-effective solution
                to protect their harvest.
              </p>
            </motion.div>

            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-4 flex items-center gap-1 text-primary font-heading text-sm hover:text-secondary transition-colors"
            >
              {expanded ? "Show Less" : "Show More"} {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
