import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import goldNecklace from "@/assets/gold-necklace.jpg";
import diamondRing from "@/assets/diamond-ring.jpg";
import bridalSet from "@/assets/bridal-set.jpg";
import bangles from "@/assets/bangles.jpg";
import earrings from "@/assets/earrings.jpg";
import mangalsutra from "@/assets/mangalsutra.jpg";
import heroImage from "@/assets/hero-jewellery.jpg";
import bridalCollection from "@/assets/bridal-collection.jpg";

const images = [
  { src: heroImage, alt: "Diamond necklace", span: "col-span-2 row-span-2" },
  { src: goldNecklace, alt: "Gold necklace", span: "" },
  { src: diamondRing, alt: "Diamond ring", span: "" },
  { src: bridalSet, alt: "Bridal set", span: "col-span-2" },
  { src: bangles, alt: "Gold bangles", span: "" },
  { src: earrings, alt: "Diamond earrings", span: "" },
  { src: mangalsutra, alt: "Mangalsutra", span: "" },
  { src: bridalCollection, alt: "Bridal collection", span: "" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <section id="gallery" className="section-padding bg-muted/30" ref={ref}>
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-14"
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
              Our Work
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
              Jewellery <span className="gold-text-gradient">Gallery</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {images.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className={`${img.span} relative overflow-hidden rounded-lg cursor-pointer group`}
                onClick={() => setSelectedImage(img.src)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/30 transition-all duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-background" onClick={() => setSelectedImage(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Jewellery zoom view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Gallery;
