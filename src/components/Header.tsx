import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface NavProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Header = ({ activeSection, setActiveSection }: NavProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "hero", icon: "🏠" },
    { label: "About", href: "about", icon: "👤" },
    { label: "Skills", href: "skills", icon: "⚡" },
    { label: "Projects", href: "projects", icon: "🚀" },
    { label: "Experience", href: "experience", icon: "📚" },
    { label: "Contact", href: "contact", icon: "💬" },
  ];

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setIsOpen(false);
    const element = document.getElementById(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-bg-primary/95 backdrop-blur-lg shadow-xl shadow-accent/5 border-b border-accent/20"
          : "bg-gradient-to-b from-bg-primary/60 to-transparent border-b border-accent/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-shrink-0 cursor-pointer group"
            onClick={() => handleNavClick("hero")}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-accent-hover rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity duration-300" />
              <div className="relative px-3 py-2 bg-bg-secondary rounded-lg border border-accent/30 group-hover:border-accent/60 transition-colors">
                <span className="text-xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
                  N
                </span>
              </div>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item, index) => (
              <motion.button
                key={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => handleNavClick(item.href)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group px-3 py-2"
              >
                <div
                  className={`flex items-center gap-2 text-sm font-medium rounded-lg px-3 py-2 transition-all duration-300 ${
                    activeSection === item.href
                      ? "text-accent bg-accent/10"
                      : "text-text-secondary group-hover:text-accent"
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span>{item.label}</span>
                </div>

                {/* Active indicator */}
                {activeSection === item.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-accent/0 via-accent to-accent/0 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 40 }}
                  />
                )}

                {/* Hover line */}
                <div
                  className={`absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-accent-hover/0 via-accent-hover to-accent-hover/0 rounded-full transition-opacity duration-300 ${
                    activeSection === item.href
                      ? "opacity-0"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2.5 rounded-lg hover:bg-accent/20 transition-colors border border-accent/20 hover:border-accent/50"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="h-0.5 bg-gradient-to-r from-accent to-accent-hover rounded-full"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="h-0.5 bg-gradient-to-r from-accent to-accent-hover rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="h-0.5 bg-gradient-to-r from-accent to-accent-hover rounded-full"
              />
            </div>
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
          >
            <div className="pb-4 space-y-2 border-t border-accent/10 pt-4">
              {navItems.map((item, idx) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => handleNavClick(item.href)}
                  whileHover={{ x: 5 }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-3 ${
                    activeSection === item.href
                      ? "bg-gradient-to-r from-accent/20 to-accent/10 text-accent border-l-2 border-accent"
                      : "text-text-secondary hover:text-accent hover:bg-accent/10 border-l-2 border-transparent"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </motion.button>
              ))}
            </div>
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
};
