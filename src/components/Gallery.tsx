import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import latteImage from "@/assets/latte-art-1.jpg";
import icedCoffeeImage from "@/assets/iced-coffee.jpg";
import pastryImage from "@/assets/pastry-1.jpg";
import cafeInteriorImage from "@/assets/cafe-interior.jpg";
import coffeeBeansImage from "@/assets/coffee-beans.jpg";

const galleryImages = [
  { id: 1, src: latteImage, alt: "Beautiful latte art", span: "md:col-span-2" },
  { id: 2, src: cafeInteriorImage, alt: "Cozy café interior", span: "md:row-span-2" },
  { id: 3, src: pastryImage, alt: "Fresh pastries", span: "" },
  { id: 4, src: icedCoffeeImage, alt: "Iced coffee", span: "" },
  { id: 5, src: coffeeBeansImage, alt: "Coffee beans", span: "md:col-span-2" },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent font-semibold text-sm uppercase tracking-wider mb-4 block">
            Gallery
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Moments Worth <span className="text-gradient">Savoring</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A visual journey through our craft, our space, and the moments we create together
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
