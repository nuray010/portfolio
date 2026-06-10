import { motion } from "framer-motion";
import { personalData } from "@/data/personal";
import profileImage from "../../5280639510385466087_121.jpg";

interface HeroProps {
  onContactClick: () => void;
}

export const Hero = ({ onContactClick }: HeroProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  const badgeItems = ["Python", "FastAPI", "PyTorch", "Docker", "AWS EC2"];

  return (
    <section
      id="hero"
      className="min-h-screen pt-28 pb-16 relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.08),transparent_22%),linear-gradient(180deg,#0B0F19_0%,#111827_100%)]"
    >
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -left-16 top-24 w-80 h-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute right-8 top-1/3 w-48 h-48 rounded-full bg-accent-hover/10 blur-3xl" />
        <div className="absolute left-1/2 bottom-10 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-center"
        >
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 rounded-full border border-accent/20 bg-bg-secondary/80 px-4 py-2 text-sm text-accent shadow-lg shadow-accent/10 backdrop-blur-sm"
            >
              <span className="inline-flex h-3 w-3 rounded-full bg-accent animate-pulse" />
              Premium portfolio for AI & backend innovation
            </motion.div>

            <motion.div variants={itemVariants}>
              <h1 className="text-5xl md:text-6xl xl:text-7xl font-black tracking-tight leading-tight">
                Building modern backend systems and AI experiences.
              </h1>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-base md:text-lg text-text-secondary max-w-3xl leading-relaxed">
                {personalData.description} I deliver production-ready APIs,
                machine learning pipelines and cloud-native applications with
                polished developer UX.
              </p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-sm font-semibold text-white shadow-xl shadow-accent/30 transition-all duration-300 hover:bg-accent-hover"
              >
                View Projects
              </motion.a>
              <motion.button
                onClick={onContactClick}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center rounded-full border border-accent/30 bg-bg-secondary/80 px-8 py-3 text-sm font-semibold text-accent transition-all duration-300 hover:border-accent hover:bg-accent/10"
              >
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5"
            >
              {badgeItems.map((badge) => (
                <div
                  key={badge}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-xs text-text-secondary shadow-sm shadow-black/10 backdrop-blur-sm"
                >
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative overflow-hidden rounded-[32px] border border-accent/20 bg-bg-secondary/90 p-6 shadow-2xl shadow-accent/15 backdrop-blur-xl">
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute bottom-8 left-6 h-16 w-16 rounded-full bg-accent-hover/15 blur-3xl" />

              <div className="flex flex-col gap-6 mb-6 md:flex-row md:items-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-[28px] border border-accent/20 shadow-xl shadow-accent/20 md:h-36 md:w-36">
                  <img
                    src={profileImage}
                    alt={`${personalData.name} photo`}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 rounded-[28px] ring-2 ring-accent/30" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.25em] text-accent/90">
                    Nuraiym
                  </p>
                  <h2 className="text-2xl font-semibold text-white">
                    AI & Backend Portfolio
                  </h2>
                  <p className="text-sm text-text-secondary">
                    IT student | Cloud & ML focused
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-3xl border border-accent/20 bg-bg-primary/80 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">
                    Core focus
                  </p>
                  <p className="mt-2 text-white font-semibold">
                    Backend, AI, Cloud deployment
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl border border-accent/20 bg-bg-primary/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">
                      Projects
                    </p>
                    <p className="mt-2 text-white font-semibold">3+ shipped</p>
                  </div>
                  <div className="rounded-3xl border border-accent/20 bg-bg-primary/80 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">
                      Cloud
                    </p>
                    <p className="mt-2 text-white font-semibold">
                      Docker + AWS
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {["API", "ML", "Docker", "Cloud", "AI"].map((label, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * idx }}
                  className="flex items-center gap-2 rounded-full border border-accent/15 bg-bg-secondary/80 px-4 py-2 text-xs text-text-secondary shadow-sm shadow-black/10"
                >
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  {label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
