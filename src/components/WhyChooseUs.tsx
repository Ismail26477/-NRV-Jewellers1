import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Gem, Sparkles, Trophy, CircleDot, Handshake } from "lucide-react";

const benefits = [
  { icon: Gem, title: "Hallmark Certified Gold", desc: "Every piece is BIS hallmark certified for guaranteed purity." },
  { icon: Sparkles, title: "Premium Craftsmanship", desc: "Handcrafted by skilled artisans with decades of experience." },
  { icon: Trophy, title: "Trusted Local Brand", desc: "25+ years of serving families in Nanded with pride." },
  { icon: CircleDot, title: "Custom Jewellery Design", desc: "Get your dream jewellery designed exactly as you envision." },
  { icon: Handshake, title: "Excellent Service", desc: "Personalized attention and after-sales support for every customer." },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Why Us
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Why Choose <span className="gold-text-gradient">Varma Jewellers</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              className="luxury-card p-6 text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <b.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-heading text-sm font-semibold text-foreground mb-2">{b.title}</h3>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
