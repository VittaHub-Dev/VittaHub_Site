import React from 'react';
import { Star } from 'lucide-react';

const MarqueeStrip = () => {
  // Create a single item unit
  const MarqueeItem = () => (
    <div className="flex items-center gap-8 mx-8">
      <span className="text-4xl md:text-5xl font-display font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white/80 to-white/40">
        VITTA HUB
      </span>
      <Star className="w-6 h-6 md:w-8 md:h-8 text-vitta-green fill-vitta-green animate-pulse" />
    </div>
  );

  // Create a sequence of items
  const MarqueeSequence = () => (
    <div className="flex items-center">
      {Array(8).fill(null).map((_, i) => (
        <MarqueeItem key={i} />
      ))}
    </div>
  );

  return (
    <div className="w-full border-y border-white/5 bg-black/40 backdrop-blur-sm overflow-hidden py-8 relative z-20">
      {/* Gradient masks for fading edges */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-vitta-black to-transparent z-10"></div>
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-vitta-black to-transparent z-10"></div>

      <div className="flex w-max animate-marquee whitespace-nowrap">
        <MarqueeSequence />
        <MarqueeSequence />
      </div>
    </div>
  );
};

export default MarqueeStrip;
