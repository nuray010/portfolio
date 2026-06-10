import { useState } from "react";
import { motion } from "framer-motion";
import { personalData } from "@/data/personal";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const socialLinks = [
    { name: "GitHub", url: personalData.github, icon: "🔗" },
    { name: "LinkedIn", url: personalData.linkedin, icon: "💼" },
    { name: "Email", url: `mailto:${personalData.email}`, icon: "✉️" },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-accent-hover mx-auto rounded-full" />
          <p className="text-text-secondary text-lg mt-6">
            Have a project in mind or want to discuss opportunities? I'd love to
            hear from you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-bg-secondary/50 border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors text-text-primary placeholder-text-secondary/50"
                  placeholder="Your name"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-bg-secondary/50 border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors text-text-primary placeholder-text-secondary/50"
                  placeholder="your.email@example.com"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-text-primary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-bg-secondary/50 border border-accent/20 rounded-lg focus:outline-none focus:border-accent/50 transition-colors text-text-primary placeholder-text-secondary/50 resize-none"
                  placeholder="Your message here..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-3 bg-gradient-to-r from-accent to-accent-hover text-white rounded-lg font-semibold shadow-lg shadow-accent/30 hover:shadow-accent/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading
                  ? "Sending..."
                  : submitted
                    ? "✓ Message Sent!"
                    : "Send Message"}
              </motion.button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center text-accent font-medium"
                >
                  Thanks for your message! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="bg-gradient-to-br from-bg-secondary/60 to-bg-secondary/20 backdrop-blur-md p-8 rounded-xl border border-accent/20">
              <h3 className="text-2xl font-semibold text-accent mb-6">
                Contact Info
              </h3>

              <div className="space-y-6">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0 text-xl">
                    📍
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary mb-1">
                      Location
                    </p>
                    <p className="text-text-secondary">
                      {personalData.location}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0 text-xl">
                    ✉️
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary mb-1">
                      Email
                    </p>
                    <a
                      href={`mailto:${personalData.email}`}
                      className="text-accent hover:text-accent-hover transition-colors"
                    >
                      {personalData.email}
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-gradient-to-br from-bg-secondary/60 to-bg-secondary/20 backdrop-blur-md p-8 rounded-xl border border-accent/20">
              <h3 className="text-lg font-semibold text-text-primary mb-4">
                Follow Me
              </h3>
              <div className="flex gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-lg bg-accent/20 hover:bg-accent/30 flex items-center justify-center text-xl transition-colors border border-accent/30 hover:border-accent/50"
                    title={link.name}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
