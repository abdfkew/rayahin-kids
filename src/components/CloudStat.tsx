import { ReactNode } from 'react';

interface CloudStatProps {
  value: string;
  label: string;
  color: string;
  delay?: number;
}

export const CloudStat = ({ value, label, color, delay = 0 }: CloudStatProps) => {
  return (
    <div className="relative group perspective-1000">
      {/* 3D Crystal Card Container */}
      <div 
        className="relative w-full aspect-square"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Deep Shadow Base */}
        <div 
          className="absolute inset-0 rounded-3xl blur-2xl opacity-30 transform translate-y-8"
          style={{ backgroundColor: color }}
        />
        
        {/* Main Card Body with 3D depth */}
        <div className="relative w-full h-full">
          {/* Back layer - darkest */}
          <div 
            className="absolute inset-0 rounded-3xl transform translate-x-2 translate-y-2"
            style={{ 
              background: `linear-gradient(145deg, ${color}40, ${color}60)`,
            }}
          />
          
          {/* Middle layer */}
          <div 
            className="absolute inset-0 rounded-3xl transform translate-x-1 translate-y-1"
            style={{ 
              background: `linear-gradient(145deg, ${color}50, ${color}70)`,
            }}
          />
          
          {/* Front face - main card */}
          <div 
            className="absolute inset-0 rounded-3xl overflow-hidden"
            style={{ 
              background: `linear-gradient(145deg, ${color}60, ${color}90)`,
              boxShadow: `
                0 20px 60px ${color}40,
                inset 0 -8px 20px ${color}30,
                inset 0 8px 20px rgba(255, 255, 255, 0.2)
              `
            }}
          >
            {/* Top light reflection */}
            <div 
              className="absolute top-0 left-0 right-0 h-1/3 opacity-30"
              style={{
                background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.6) 0%, transparent 100%)'
              }}
            />
            
            {/* Side light reflection */}
            <div 
              className="absolute top-0 left-0 bottom-0 w-1/4 opacity-20"
              style={{
                background: 'linear-gradient(90deg, rgba(255, 255, 255, 0.5) 0%, transparent 100%)'
              }}
            />
            
            {/* Corner highlight */}
            <div 
              className="absolute top-4 left-4 w-16 h-16 rounded-full opacity-40 blur-xl"
              style={{
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%)'
              }}
            />
            
            {/* Bottom dark accent */}
            <div 
              className="absolute bottom-0 left-0 right-0 h-1/4 opacity-20"
              style={{
                background: 'linear-gradient(0deg, rgba(0, 0, 0, 0.4) 0%, transparent 100%)'
              }}
            />
          </div>
          
          {/* Content Container - Centered */}
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-6">
            {/* Value */}
            <div 
              className="text-5xl md:text-6xl font-bold mb-2 text-white drop-shadow-2xl"
              style={{
                textShadow: `
                  0 2px 4px rgba(0, 0, 0, 0.3),
                  0 4px 12px rgba(0, 0, 0, 0.2),
                  0 0 20px ${color}80
                `
              }}
            >
              {value}
            </div>
            
            {/* Label with subtle background */}
            <div className="relative">
              {/* Label background glow */}
              <div 
                className="absolute inset-0 bg-white/20 backdrop-blur-sm rounded-full blur-sm"
              />
              <div 
                className="relative text-sm md:text-base font-bold text-white px-4 py-1 rounded-full"
                style={{
                  textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)'
                }}
              >
                {label}
              </div>
            </div>
          </div>
          
          {/* Decorative corner cuts */}
          <div 
            className="absolute top-0 right-0 w-8 h-8 opacity-30"
            style={{
              background: 'linear-gradient(135deg, transparent 50%, rgba(0, 0, 0, 0.2) 50%)',
            }}
          />
          <div 
            className="absolute bottom-0 left-0 w-8 h-8 opacity-30"
            style={{
              background: 'linear-gradient(-45deg, transparent 50%, rgba(0, 0, 0, 0.2) 50%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
