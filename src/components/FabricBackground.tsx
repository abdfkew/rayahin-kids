import { motion } from 'framer-motion';

const FabricBackground = () => {
  return (
    <div className="fabric-shapes" aria-hidden="true">
      {/* Floating fabric shapes with animation */}
      <motion.div 
        className="fabric-shape fabric-shape-1"
        animate={{
          x: [0, 30, -20, 20, 0],
          y: [0, -20, 30, 20, 0],
          scale: [1, 1.05, 0.95, 1.02, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="fabric-shape fabric-shape-2"
        animate={{
          x: [0, -30, 20, -20, 0],
          y: [0, 20, -30, 20, 0],
          scale: [1, 0.95, 1.05, 0.98, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      <motion.div 
        className="fabric-shape fabric-shape-3"
        animate={{
          x: [0, 20, -30, 10, 0],
          y: [0, -30, 20, -10, 0],
          scale: [1, 1.03, 0.97, 1.01, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />
      <motion.div 
        className="fabric-shape fabric-shape-4"
        animate={{
          x: [0, -20, 30, -10, 0],
          y: [0, 30, -20, 10, 0],
          scale: [1, 0.98, 1.04, 0.99, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 6
        }}
      />
      
      {/* Extra subtle waves */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-full opacity-30"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 50% 0%, hsl(14 100% 58% / 0.04) 0%, transparent 50%),
            radial-gradient(ellipse 80% 50% at 0% 50%, hsl(267 85% 68% / 0.03) 0%, transparent 50%),
            radial-gradient(ellipse 80% 50% at 100% 50%, hsl(204 100% 55% / 0.03) 0%, transparent 50%)
          `
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default FabricBackground;
