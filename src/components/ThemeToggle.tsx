import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { useState } from 'react';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isSwinging, setIsSwinging] = useState(false);

  return (
    <div className="fixed top-0 right-2 z-50 flex flex-col items-center select-none">
      {/* Animated rope wire using SVG */}
      <svg
        width="16"
        height="68"
        viewBox="0 0 16 68"
        fill="none"
        className={`block mb-[-4px] ${isSwinging ? 'rope-swing' : ''}`}
        style={{ display: 'block' }}
      >
        <path
          id="rope-path"
          d="M8 0 Q12 12 8 24 Q4 36 8 68"
          stroke="currentColor"
          strokeWidth="2"
          className="text-primary/60"
          fill="none"
        />
      </svg>
      {/* Hanging bulb */}
      <button
        aria-label="Toggle theme"
        onClick={() => {
          toggleTheme();
          setIsSwinging(true);
          setTimeout(() => setIsSwinging(false), 1200);
        }}
        className="relative flex flex-col items-center justify-center"
        style={{ outline: 'none', border: 'none', background: 'none' }}
      >
        <span
          className={
            `block w-12 h-12 rounded-full shadow-lg border-4 border-primary flex items-center justify-center transition-all duration-500 ` +
            (isSwinging ? 'bulb-swing ' : '') +
            (theme === 'dark' ? 'bg-primary/90 bulb-glow' : 'bg-secondary/90')
          }
        >
          {theme === 'dark' ? (
            <Sun className="h-8 w-8 text-secondary drop-shadow-lg" />
          ) : (
            <Moon className="h-8 w-8 text-primary" />
          )}
        </span>
      </button>
      {/* Bulb base */}
      <div className="w-6 h-2 bg-primary rounded-b-lg mt-[-2px]" />
      <style>{`
        .bulb-swing, .rope-swing {
          animation: swing-smooth 1.2s ease-in-out;
          transform-origin: top center;
        }
        @keyframes swing-smooth {
          0%   { transform: rotate(-10deg); }
          25%  { transform: rotate(10deg); }
          50%  { transform: rotate(-10deg); }
          75%  { transform: rotate(10deg); }
          100% { transform: rotate(0deg); }
        }
        .bulb-glow {
          box-shadow: 0 0 32px 8px #701C1C66;
        }
      `}</style>
    </div>
  );
};

export default ThemeToggle;