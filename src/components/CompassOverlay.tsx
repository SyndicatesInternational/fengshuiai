import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface CompassOverlayProps {
  rotation: number;
  onRotate: (degrees: number) => void;
  size?: number;
}

export const CompassOverlay = ({ rotation, onRotate, size = 200 }: CompassOverlayProps) => {
  const { t } = useTranslation();

  const handleRotation = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const degrees = (angle * 180) / Math.PI + 90;
    onRotate(degrees < 0 ? degrees + 360 : degrees);
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className="compass-overlay cursor-pointer touch-none"
      style={{ transform: `rotate(${rotation}deg)` }}
      onPointerDown={handleRotation}
      onPointerMove={(e) => e.buttons === 1 && handleRotation(e)}
      whileHover={{ scale: 1.02 }}
    >
      {/* Outer ring */}
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="none"
        stroke="hsl(var(--zen-gold))"
        strokeWidth="2"
        opacity="0.3"
      />
      <circle
        cx="100"
        cy="100"
        r="85"
        fill="none"
        stroke="hsl(var(--zen-gold))"
        strokeWidth="1"
        opacity="0.2"
      />

      {/* Degree markers */}
      {Array.from({ length: 72 }).map((_, i) => {
        const angle = i * 5;
        const isMajor = angle % 30 === 0;
        const length = isMajor ? 12 : 6;
        const x1 = 100 + (80 - length) * Math.sin((angle * Math.PI) / 180);
        const y1 = 100 - (80 - length) * Math.cos((angle * Math.PI) / 180);
        const x2 = 100 + 80 * Math.sin((angle * Math.PI) / 180);
        const y2 = 100 - 80 * Math.cos((angle * Math.PI) / 180);
        
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="hsl(var(--zen-gold))"
            strokeWidth={isMajor ? 2 : 1}
            opacity={isMajor ? 0.8 : 0.3}
          />
        );
      })}

      {/* Direction labels */}
      <text x="100" y="30" textAnchor="middle" fill="hsl(var(--destructive))" fontWeight="bold" fontSize="14">
        {t('north')}
      </text>
      <text x="170" y="104" textAnchor="middle" fill="hsl(var(--foreground))" fontWeight="500" fontSize="12">
        {t('east')}
      </text>
      <text x="100" y="178" textAnchor="middle" fill="hsl(var(--foreground))" fontWeight="500" fontSize="12">
        {t('south')}
      </text>
      <text x="30" y="104" textAnchor="middle" fill="hsl(var(--foreground))" fontWeight="500" fontSize="12">
        {t('west')}
      </text>

      {/* Compass needle */}
      <path
        d="M100 40 L105 100 L100 110 L95 100 Z"
        fill="hsl(var(--destructive))"
        opacity="0.9"
      />
      <path
        d="M100 160 L105 100 L100 90 L95 100 Z"
        fill="hsl(var(--foreground))"
        opacity="0.4"
      />

      {/* Center circle */}
      <circle
        cx="100"
        cy="100"
        r="8"
        fill="hsl(var(--zen-gold))"
      />
      <circle
        cx="100"
        cy="100"
        r="4"
        fill="hsl(var(--background))"
      />
    </motion.svg>
  );
};
