import type { JewelleryType, Metal, Stone } from '../../types/Article';

interface Props {
  type: JewelleryType;
  metal: Metal;
  stone: Stone;
  size?: number;
  className?: string;
}

const metalColors: Record<Metal, string> = {
  Gold: '#C9A84C',
  Silver: '#C0C0C0',
  Platinum: '#E5E4E2',
  'Rose Gold': '#B76E79',

};

const stoneColors: Record<Stone, string> = {
  Diamond: '#E8F4FC',
  Ruby: '#9B1B30',
  Emerald: '#046307',
  Sapphire: '#0F4C81',
  Pearl: '#F5F0E6',
  'No Stone': 'transparent',
};

export function JewellerySVG({ type, metal, stone, size = 48, className = '' }: Props) {
  const fill = metalColors[metal] ?? '#C9A84C';

  const accent = stoneColors[stone] ?? 'transparent';

  const hasStone =
    stone !== 'No Stone' &&
    accent !== 'transparent';

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 64 64',
    className,
    fill: 'none',
  };

  switch (type) {
    case 'Ring':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="38" rx="18" ry="7" stroke={fill} strokeWidth="3.5" opacity="0.9" />
          <ellipse cx="32" cy="36" rx="14" ry="5" stroke={fill} strokeWidth="2" opacity="0.5" />
          {hasStone && (
            <circle cx="32" cy="28" r="6" fill={accent} stroke={fill} strokeWidth="1.5" />
          )}
          {!hasStone && (
            <path d="M26 30 Q32 24 38 30" stroke={fill} strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
      );

    case 'Bangle':
      return (
        <svg {...common}>
          <ellipse cx="32" cy="32" rx="22" ry="14" stroke={fill} strokeWidth="4" />
          <ellipse cx="32" cy="32" rx="16" ry="9" stroke={fill} strokeWidth="1.5" opacity="0.4" />
          {hasStone && (
            <>
              <circle cx="20" cy="32" r="3" fill={accent} />
              <circle cx="44" cy="32" r="3" fill={accent} />
            </>
          )}
        </svg>
      );

    case 'Bracelet':
      return (
        <svg {...common}>
          <path
            d="M12 32 Q20 18 32 18 Q44 18 52 32 Q44 46 32 46 Q20 46 12 32"
            stroke={fill}
            strokeWidth="3.5"
            fill="none"
          />
          {hasStone && (
            <>
              <circle cx="22" cy="28" r="2.5" fill={accent} />
              <circle cx="32" cy="24" r="2.5" fill={accent} />
              <circle cx="42" cy="28" r="2.5" fill={accent} />
            </>
          )}
        </svg>
      );

    case 'Chain':
      return (
        <svg {...common}>
          <path
            d="M16 20 Q24 28 32 20 Q40 28 48 20"
            stroke={fill}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 32 Q24 40 32 32 Q40 40 48 32"
            stroke={fill}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M16 44 Q24 52 32 44 Q40 52 48 44"
            stroke={fill}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case 'Necklace':
      return (
        <svg {...common}>
          <path
            d="M12 18 Q32 48 52 18"
            stroke={fill}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          {hasStone && (
            <circle cx="32" cy="42" r="5" fill={accent} stroke={fill} strokeWidth="1.2" />
          )}
          {!hasStone && (
            <circle cx="32" cy="42" r="3.5" stroke={fill} strokeWidth="2" fill="none" />
          )}
        </svg>
      );

    case 'Earrings':
      return (
        <svg {...common}>
          <circle cx="22" cy="22" r="5" stroke={fill} strokeWidth="2.5" fill={hasStone ? accent : 'none'} />
          <line x1="22" y1="27" x2="22" y2="38" stroke={fill} strokeWidth="2" />
          <circle cx="22" cy="42" r="3" fill={fill} opacity="0.7" />
          <circle cx="42" cy="22" r="5" stroke={fill} strokeWidth="2.5" fill={hasStone ? accent : 'none'} />
          <line x1="42" y1="27" x2="42" y2="38" stroke={fill} strokeWidth="2" />
          <circle cx="42" cy="42" r="3" fill={fill} opacity="0.7" />
        </svg>
      );

    case 'Pendant':
      return (
        <svg {...common}>
          <path
            d="M24 14 Q32 8 40 14"
            stroke={fill}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <line x1="32" y1="14" x2="32" y2="28" stroke={fill} strokeWidth="2" />
          <path
            d="M22 28 L32 48 L42 28 Z"
            fill={hasStone ? accent : fill}
            stroke={fill}
            strokeWidth="1.5"
            opacity={hasStone ? 0.9 : 0.7}
          />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="16" stroke={fill} strokeWidth="3" />
        </svg>
      );
  }
}
