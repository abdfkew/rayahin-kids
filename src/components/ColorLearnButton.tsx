import { Palette } from 'lucide-react';

interface ColorLearnButtonProps {
  onClick?: () => void;
  className?: string;
}

/**
 * Small glowing "لوّن وتعلّم" button designed to be embedded inside
 * the search input on the left (end) side in RTL layouts.
 * A rotating rainbow halo pulses behind the pill to draw attention.
 */
export const ColorLearnButton = ({ onClick, className = '' }: ColorLearnButtonProps) => {
  return (
    <div
      className={`absolute top-1/2 -translate-y-1/2 end-1.5 ${className}`}
      dir="rtl"
    >
      {/* rotating rainbow halo */}
      <div className="pointer-events-none absolute inset-0 -m-[3px] rounded-full opacity-90 blur-[6px] animate-[spin_4s_linear_infinite]"
        style={{
          background:
            'conic-gradient(from 0deg, #ff6b6b, #ffd93d, #6bcB77, #4d96ff, #b57bff, #ff6b6b)',
        }}
      />
      {/* pulsing outer ring */}
      <div className="pointer-events-none absolute inset-0 -m-[2px] rounded-full animate-ping opacity-40"
        style={{
          background:
            'conic-gradient(from 0deg, #ff6b6b, #ffd93d, #6bcB77, #4d96ff, #b57bff, #ff6b6b)',
        }}
      />

      <button
        type="button"
        onClick={onClick}
        aria-label="لوّن وتعلّم"
        className="relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-white shadow-md transition-transform hover:scale-105 active:scale-95"
        style={{
          background:
            'linear-gradient(135deg, #ff5f6d 0%, #ffc371 25%, #47b881 55%, #4d96ff 85%, #b57bff 100%)',
        }}
      >
        <Palette className="w-3.5 h-3.5" />
        <span className="whitespace-nowrap">لوّن وتعلّم</span>
      </button>
    </div>
  );
};
