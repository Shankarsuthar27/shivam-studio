import React from 'react';

export const Marquee: React.FC = () => {
  return (
    <div className="pt-0 pb-6 md:pt-0 md:pb-20 overflow-hidden bg-white text-black select-none pointer-events-none">
      {/* First row - scrolling left */}
      <div className="whitespace-nowrap flex overflow-hidden">
        <div className="anim-loop-left font-medium uppercase tracking-widest text-[48px] md:text-[150px] inline-block">
          BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - &nbsp;
        </div>
        <div className="anim-loop-left font-medium uppercase tracking-widest text-[48px] md:text-[150px] inline-block">
          BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - BEAUTIFUL SPACES IN THE BEST - &nbsp;
        </div>
      </div>

      {/* Second row - scrolling right */}
      <div className="whitespace-nowrap flex overflow-hidden mt-2 md:mt-8">
        <div className="anim-loop-right font-medium uppercase tracking-widest text-[48px] md:text-[150px] inline-block">
          LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - &nbsp;
        </div>
        <div className="anim-loop-right font-medium uppercase tracking-widest text-[48px] md:text-[150px] inline-block">
          LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - LUXURY FAMILY RESIDENCES - &nbsp;
        </div>
      </div>
    </div>
  );
};

export default Marquee;
