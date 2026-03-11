import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Gem, Users } from "lucide-react";

const stats = [
  { icon: Award, label: "Years of Trust", value: "25+" },
  { icon: Shield, label: "Hallmark Certified", value: "100%" },
  { icon: Gem, label: "Unique Designs", value: "5000+" },
  { icon: Users, label: "Happy Customers", value: "10,000+" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
              Our Legacy
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Crafting <span className="gold-text-gradient">Elegance</span> Since 2000
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-6">
              Founded by <strong className="text-foreground">Nandlal Ratanlal Varma</strong>, 
              Varma Jewellers has been the cornerstone of trust and craftsmanship in Nanded, Maharashtra. 
              Every piece we create tells a story of tradition, artistry, and timeless beauty.
            </p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              With over two decades of expertise in gold and diamond jewellery, we blend traditional 
              Maharashtrian designs with contemporary aesthetics. Our commitment to hallmark-certified 
              gold and ethically sourced diamonds ensures every purchase is an investment in quality.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Gem className="text-primary" size={20} />
              </div>
              <div>
                <p className="font-heading text-lg font-semibold text-foreground">Nandlal Ratanlal Varma</p>
                <p className="font-body text-sm text-muted-foreground">Founder & Master Jeweller</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="luxury-card p-6 text-center"
              >
                <stat.icon className="mx-auto mb-3 text-primary" size={28} />
                <p className="font-heading text-2xl md:text-3xl font-bold text-foreground">{stat.value}</p>
                <p className="font-body text-xs tracking-wider uppercase text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
