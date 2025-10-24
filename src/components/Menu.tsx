import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import latteImage from "@/assets/latte-art-1.jpg";
import icedCoffeeImage from "@/assets/iced-coffee.jpg";
import pastryImage from "@/assets/pastry-1.jpg";

const categories = ["All", "Hot Coffee", "Cold Brews", "Pastries", "Specials"];

const menuItems = [
  {
    id: 1,
    name: "Classic Cappuccino",
    description: "Rich espresso with velvety steamed milk and perfect foam",
    price: "$4.50",
    category: "Hot Coffee",
    image: latteImage,
    special: false,
  },
  {
    id: 2,
    name: "Signature Latte",
    description: "Smooth espresso with artisan milk foam in beautiful latte art",
    price: "$5.00",
    category: "Hot Coffee",
    image: latteImage,
    special: true,
  },
  {
    id: 3,
    name: "Iced Caramel Latte",
    description: "Refreshing cold brew with caramel swirls and cream",
    price: "$5.50",
    category: "Cold Brews",
    image: icedCoffeeImage,
    special: false,
  },
  {
    id: 4,
    name: "Butter Croissant",
    description: "Flaky, golden layers with a buttery melt-in-your-mouth texture",
    price: "$3.50",
    category: "Pastries",
    image: pastryImage,
    special: false,
  },
  {
    id: 5,
    name: "Cold Brew Tonic",
    description: "Innovative blend of cold brew and tonic water with citrus notes",
    price: "$6.00",
    category: "Cold Brews",
    image: icedCoffeeImage,
    special: true,
  },
  {
    id: 6,
    name: "Almond Croissant",
    description: "Buttery croissant filled with almond cream and topped with sliced almonds",
    price: "$4.00",
    category: "Pastries",
    image: pastryImage,
    special: false,
  },
];

const Menu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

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
            Our Menu
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Crafted with <span className="text-gradient">Perfection</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover our carefully curated selection of artisan beverages and handmade treats
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={`rounded-full px-6 ${
                activeCategory === category 
                  ? "bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg" 
                  : "hover:bg-accent/10"
              }`}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Image */}
                <div className="relative overflow-hidden h-64">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {item.special && (
                    <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold animate-glow-pulse">
                      Special
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Content */}
                <div className="p-6 bg-card">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-card-foreground group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-xl font-bold text-accent">{item.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
