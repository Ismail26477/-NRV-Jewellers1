import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, MapPin, MessageCircle, Clock } from "lucide-react";

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding bg-muted/30" ref={ref}>
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Visit <span className="gold-text-gradient">Our Store</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-1">Our Location</h3>
                <p className="font-body text-sm text-muted-foreground">Nanded, Maharashtra, India</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-1">Call Us</h3>
                <a href="tel:9657333301" className="font-body text-sm text-primary hover:underline">+91 9657333301</a>
                <p className="font-body text-xs text-muted-foreground mt-1">Nandlal Ratanlal Varma</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Clock className="text-primary" size={20} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-1">Store Hours</h3>
                <p className="font-body text-sm text-muted-foreground">Mon – Sat: 10:00 AM – 8:00 PM</p>
                <p className="font-body text-sm text-muted-foreground">Sunday: By Appointment</p>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="tel:9657333301"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-body text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Phone size={16} />
                Call Now
              </a>
              <a
                href="https://wa.me/919657333301"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-full font-body text-sm font-medium hover:bg-primary/10 transition-colors"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="rounded-lg overflow-hidden shadow-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60352.44!2d77.28!3d19.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd1d7a2f1b4f5b1%3A0x8f1b0b26f5b5d5e1!2sNanded%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Varma Jewellers Location - Nanded"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
