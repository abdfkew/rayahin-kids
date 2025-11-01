import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CloudStatProps {
  value: string;
  label: string;
  color: string;
  delay?: number;
}

export const CloudStat = ({ value, label, color, delay = 0 }: CloudStatProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ 
        scale: 1.05,
        y: -5,
        transition: { duration: 0.3 }
      }}
      className="relative group"
    >
      {/* Floating Animation */}
      <motion.div
        animate={{ 
          y: [0, -8, 0],
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.5
        }}
        className="relative"
      >
        {/* Cloud Shape Container */}
        <div className="relative w-full aspect-[1.4/1] flex items-center justify-center">
          {/* Shadow */}
          <div 
            className="absolute bottom-0 w-[85%] h-3 rounded-full blur-md opacity-20"
            style={{ backgroundColor: color }}
          />
          
          {/* Main Cloud Body - Multiple circles creating cloud shape */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Bottom large circle */}
            <div 
              className="absolute bottom-[15%] w-[70%] h-[50%] rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${color}20 0%, ${color}35 100%)`,
                boxShadow: `0 8px 24px ${color}40, inset 0 -2px 8px ${color}30`
              }}
            />
            
            {/* Left medium circle */}
            <div 
              className="absolute left-[8%] bottom-[25%] w-[45%] h-[45%] rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${color}25 0%, ${color}40 100%)`,
                boxShadow: `0 6px 18px ${color}35, inset 0 -2px 6px ${color}25`
              }}
            />
            
            {/* Right medium circle */}
            <div 
              className="absolute right-[8%] bottom-[25%] w-[45%] h-[45%] rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${color}25 0%, ${color}40 100%)`,
                boxShadow: `0 6px 18px ${color}35, inset 0 -2px 6px ${color}25`
              }}
            />
            
            {/* Top center circle */}
            <div 
              className="absolute top-[15%] w-[55%] h-[45%] rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${color}30 0%, ${color}45 100%)`,
                boxShadow: `0 4px 16px ${color}40, inset 0 2px 8px rgba(255, 255, 255, 0.3)`
              }}
            />

            {/* Highlight shine on top */}
            <div 
              className="absolute top-[18%] left-[35%] w-[30%] h-[20%] rounded-full opacity-40 blur-sm"
              style={{ 
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%)'
              }}
            />
          </div>
          
          {/* Content on top of cloud */}
          <div className="relative z-10 text-center px-4">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl py-3 px-4 shadow-lg">
              <div 
                className="text-4xl md:text-5xl font-bold mb-1"
                style={{ color: color }}
              >
                {value}
              </div>
              <div 
                className="text-sm md:text-base font-semibold"
                style={{ color: color }}
              >
                {label}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Hover glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: color }}
      />
    </motion.div>
  );
};
