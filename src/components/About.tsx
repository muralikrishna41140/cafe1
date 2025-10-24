import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import coffeeBeansImage from "@/assets/coffee-beans.jpg";
import cafeInteriorImage from "@/assets/cafe-interior.jpg";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={cafeInteriorImage} 
                alt="Cozy café interior with warm lighting" 
                className="w-full h-[500px] object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-8 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-background"
            >
              <img 
                src={coffeeBeansImage} 
                alt="Fresh roasted coffee beans" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Born from Passion, <span className="text-gradient">Brewed with Love</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At BrewVerse Café, every cup is a journey. We source the finest beans from around the world, 
              roasted to perfection in small batches. Our baristas are artists, crafting each drink with 
              precision and care.
            </p>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              More than just a café, we're a community hub where stories are shared, friendships are forged, 
              and memories are made over exceptional coffee. Step into our world and discover why every visit 
              feels like coming home.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-accent mb-2">12+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-accent mb-2">50+</div>
                <div className="text-sm text-muted-foreground">Coffee Varieties</div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-accent mb-2">10k+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
