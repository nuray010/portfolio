import { motion } from "framer-motion";
import { personalData } from "@/data/personal";

export const About = () => {
  const highlights = [
    "Backend Development",
    "Machine Learning",
    "Cloud Computing",
    "Data Analysis",
    "Problem Solving",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-accent">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent-hover mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-lg leading-relaxed"
            >
              {personalData.shortBio}
            </motion.p>

            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl font-semibold text-accent">
                Key Strengths
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-accent/10 border border-accent/20 hover:border-accent/50 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-text-secondary">{highlight}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Stats Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-bg-secondary/50 to-bg-secondary/20 backdrop-blur-md p-8 rounded-2xl border border-accent/20 shadow-2xl shadow-accent/10 hover:shadow-accent/20 transition-shadow"
          >
            <div className="space-y-8">
              <div>
                <h3 className="text-accent text-sm font-semibold mb-2 uppercase tracking-wider">
                  Education
                </h3>
                <p className="text-text-primary font-semibold mb-1">
                  {personalData.education.school}
                </p>
                <p className="text-text-secondary text-sm">
                  {personalData.education.field}
                </p>
                <p className="text-text-secondary/60 text-sm mt-2">
                  {personalData.education.startYear} -{" "}
                  {personalData.education.endYear}
                </p>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-accent/20 via-accent/50 to-accent/20" />

              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-accent mb-2">3+</p>
                  <p className="text-text-secondary text-sm">
                    Projects Completed
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-accent mb-2">5+</p>
                  <p className="text-text-secondary text-sm">Technologies</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
