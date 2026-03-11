import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import bridalImage from "@/assets/bridal-collection.jpg";

const BridalCollection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="bridal" className="relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0">
        <img src={bridalImage} alt="Bridal jewellery collection" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-foreground/40" />
      </div>

      <div className="relative z-10 section-padding">
        <div className="container mx-auto">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block"
            >
              Wedding Collection
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-3xl md:text-5xl font-bold mb-6"
              style={{ color: "hsl(40 30% 96%)" }}
            >
              Exquisite <span className="gold-text-gradient">Bridal</span> Jewellery
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-display text-lg leading-relaxed mb-8"
              style={{ color: "hsl(40 20% 80%)" }}
            >
              Make your special day unforgettable with our handcrafted bridal sets. 
              From traditional Maharashtrian designs to contemporary diamond collections, 
              every piece is crafted to make the bride shine.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {["Bridal Gold Sets", "Diamond Collection", "Maharashtrian Traditional"].map((item) => (
                <span
                  key={item}
                  className="font-body text-xs tracking-wider uppercase border border-primary/40 px-4 py-2 rounded-full"
                  style={{ color: "hsl(43 74% 52%)" }}
                >
                  {item}
                </span>
              ))}
            </motion.div>
            <motion.a
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              href="https://wa.me/919657333301?text=I%20am%20interested%20in%20bridal%20jewellery"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 gold-gradient text-primary-foreground px-8 py-4 rounded-full font-body text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition-all"
            >
              Enquire Now
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BridalCollection;
