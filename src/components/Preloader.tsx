import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 2.5 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] bg-primary flex items-center justify-center"
    >
      <div className="text-center">
        {/* Coffee Cup Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-32 h-32 mx-auto mb-8"
        >
          <Coffee className="w-full h-full text-accent" />
          
          {/* Filling Animation */}
          <motion.div
            initial={{ height: "0%" }}
            animate={{ height: "80%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute bottom-0 left-0 right-0 bg-accent/30 rounded-b-full"
            style={{ margin: "0 20%" }}
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-primary-foreground mb-2">
            BrewVerse
          </h2>
          <p className="text-primary-foreground/70">
            Brewing your experience...
          </p>
        </motion.div>

        {/* Loading Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1, 0] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
              className="w-2 h-2 bg-accent rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
