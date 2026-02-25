import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import aboutImg from "@/assets/about-training.jpg";

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="section-padding relative z-10">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="font-display text-2xl md:text-4xl text-center mb-16 neon-underline inline-block mx-auto w-fit"
        >
          <span className="gradient-text">About Me</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex-1 glass p-8 neon-border"
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              Motivated IT graduate with a strong foundation in Python, Java, SQL and Full Stack Development.
              Recognized for delivering engaging and practical technical training sessions that make complex
              concepts easy to understand.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As a Corporate Trainer and IT Specialist, she combines technical expertise with a natural ability
              to mentor students, helping them build confidence and industry-level skills.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              She is deeply passionate about teaching, guiding learners, and creating interactive learning
              environments where students actively participate and grow.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex-1 max-w-md"
          >
            <div className="relative group rounded-xl overflow-hidden neon-border-purple border">
              <img
                src={aboutImg}
                alt="Kirthiga training session"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
