import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Calendar, MapPin, Gift, MessageCircle, Clock } from "lucide-react";

const features = [
  {
    icon: ShoppingBag,
    title: "Online Ordering",
    description: "Skip the line and order ahead for quick pickup",
  },
  {
    icon: Calendar,
    title: "Table Reservation",
    description: "Reserve your favorite spot for meetings or relaxation",
  },
  {
    icon: MapPin,
    title: "Find Us Easily",
    description: "Conveniently located with easy parking access",
  },
  {
    icon: Gift,
    title: "Loyalty Rewards",
    description: "Earn points with every purchase and unlock exclusive perks",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Orders",
    description: "Chat with us directly for custom orders and inquiries",
  },
  {
    icon: Clock,
    title: "Extended Hours",
    description: "Open early to late, perfect for any schedule",
  },
];

const Features = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Your Coffee, <span className="text-gradient">Your Way</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We've designed every aspect of your experience to be seamless, convenient, and delightful
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="glass rounded-2xl p-8 h-full hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover-glow">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/20 text-accent mb-6 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3 group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
