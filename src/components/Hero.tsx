import { motion } from "framer-motion";
import heroImage from "@/assets/hero-jewellery.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury gold and diamond jewellery by Varma Jewellers"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="inline-block font-body text-xs tracking-[0.4em] uppercase text-primary border border-primary/40 px-4 py-2 rounded-full">
              Premium Jewellery House
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ color: "hsl(40 30% 96%)" }}
          >
            Timeless Jewellery for Every{" "}
            <span className="gold-text-gradient">Precious Moment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-display text-xl md:text-2xl mb-10 leading-relaxed"
            style={{ color: "hsl(40 20% 80%)" }}
          >
            Handcrafted gold and diamond jewellery designed with elegance and trust.
            A legacy of craftsmanship from the heart of Nanded.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#collection"
              className="gold-gradient text-primary-foreground px-8 py-4 rounded-full font-body text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition-all duration-300 gold-glow"
            >
              Explore Collection
            </a>
            <a
              href="https://wa.me/919657333301?text=I%20would%20like%20to%20book%20a%20visit"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-primary/60 px-8 py-4 rounded-full font-body text-sm font-semibold tracking-wider uppercase hover:bg-primary/10 transition-all duration-300"
              style={{ color: "hsl(43 74% 52%)" }}
            >
              Book a Visit
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
