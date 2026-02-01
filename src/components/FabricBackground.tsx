const FabricBackground = () => {
  return (
    <div className="fabric-shapes" aria-hidden="true">
      {/* Static floating fabric shapes */}
      <div 
        className="fabric-shape fabric-shape-1"
        style={{
          transform: 'translate(15px, -10px) scale(1.02)'
        }}
      />
      <div 
        className="fabric-shape fabric-shape-2"
        style={{
          transform: 'translate(-15px, 10px) scale(0.98)'
        }}
      />
      <div 
        className="fabric-shape fabric-shape-3"
        style={{
          transform: 'translate(10px, -15px) scale(1.01)'
        }}
      />
      <div 
        className="fabric-shape fabric-shape-4"
        style={{
          transform: 'translate(-10px, 15px) scale(0.99)'
        }}
      />
      
      {/* Static subtle waves overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-full opacity-40"
        style={{
          background: `
            radial-gradient(ellipse 100% 60% at 50% 0%, hsl(14 100% 58% / 0.04) 0%, transparent 50%),
            radial-gradient(ellipse 80% 50% at 0% 50%, hsl(267 85% 68% / 0.03) 0%, transparent 50%),
            radial-gradient(ellipse 80% 50% at 100% 50%, hsl(204 100% 55% / 0.03) 0%, transparent 50%)
          `
        }}
      />
    </div>
  );
};

export default FabricBackground;
