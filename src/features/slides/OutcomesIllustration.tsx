import { motion } from 'motion/react';

/**
 * Decorative scene for the outcomes slide: two learners greeting each other, with floating
 * badges for the lesson topics (letters, numbers, Germany, questions). Colours come from the
 * course colour key, so it follows the light and dark themes. Gentle floating motion is
 * switched off by MotionConfig when reduced motion is on.
 */
export function OutcomesIllustration({ className = '' }: { className?: string }) {
  const float = (delay: number) => ({
    animate: { y: [0, -6, 0] },
    transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const, delay },
  });
  return (
    <svg
      viewBox="0 0 360 400"
      role="img"
      aria-label="Illustration: two learners greet each other in German, surrounded by the lesson topics."
      className={className}
    >
      {/* backdrop */}
      <circle cx="180" cy="215" r="150" fill="var(--lang-de-soft)" />
      <circle cx="180" cy="215" r="112" fill="var(--surface)" opacity="0.65" />

      {/* sparkles (decoration) */}
      <g fill="var(--accent)">
        <path d="M52 92l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <path d="M318 300l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M300 70l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" />
      </g>

      {/* learner 1 */}
      <g>
        <path d="M78 352c0-46 22-74 52-74s52 28 52 74z" fill="var(--lang-de)" />
        <circle cx="130" cy="244" r="30" fill="#c68642" />
        <path
          d="M100 240c0-22 14-34 30-34s30 12 30 34c-8-12-18-16-30-16s-22 4-30 16z"
          fill="#2b1d14"
        />
        <circle cx="120" cy="246" r="3" fill="#2b1d14" />
        <circle cx="140" cy="246" r="3" fill="#2b1d14" />
        <path
          d="M121 258q9 7 18 0"
          stroke="#2b1d14"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        {/* raised hand */}
        <g>
          <path d="M92 300l-22-40" stroke="var(--lang-de)" strokeWidth="14" strokeLinecap="round" />
          <circle cx="68" cy="256" r="10" fill="#c68642" />
        </g>
      </g>

      {/* learner 2 */}
      <g>
        <path d="M178 352c0-46 22-74 52-74s52 28 52 74z" fill="var(--lang-en)" />
        <circle cx="230" cy="244" r="30" fill="#8d5524" />
        <path
          d="M198 248c-2-26 14-42 32-42s34 16 32 42c-4-14-14-22-32-22s-28 8-32 22z"
          fill="#1b1b1b"
        />
        <circle cx="220" cy="246" r="3" fill="#1b1b1b" />
        <circle cx="240" cy="246" r="3" fill="#1b1b1b" />
        <path
          d="M221 258q9 7 18 0"
          stroke="#1b1b1b"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* speech bubbles */}
      <motion.g {...float(0)}>
        <rect
          x="40"
          y="140"
          width="104"
          height="44"
          rx="14"
          fill="var(--surface)"
          stroke="var(--lang-de)"
          strokeWidth="3"
        />
        <path
          d="M100 184l8 14 6-14z"
          fill="var(--surface)"
          stroke="var(--lang-de)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="99" y="180" width="17" height="6" fill="var(--surface)" />
        <text
          x="92"
          y="169"
          textAnchor="middle"
          lang="de"
          fontFamily="var(--font-serif)"
          fontWeight="800"
          fontSize="20"
          fill="var(--lang-de)"
        >
          Hallo!
        </text>
      </motion.g>
      <motion.g {...float(0.8)}>
        <rect
          x="190"
          y="128"
          width="136"
          height="44"
          rx="14"
          fill="var(--surface)"
          stroke="var(--lang-de)"
          strokeWidth="3"
        />
        <path
          d="M236 172l-6 14 14-14z"
          fill="var(--surface)"
          stroke="var(--lang-de)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <rect x="229" y="168" width="17" height="6" fill="var(--surface)" />
        <text
          x="258"
          y="157"
          textAnchor="middle"
          lang="de"
          fontFamily="var(--font-serif)"
          fontWeight="800"
          fontSize="20"
          fill="var(--lang-de)"
        >
          Guten Tag!
        </text>
      </motion.g>

      {/* topic badges */}
      <motion.g {...float(0.4)}>
        <circle
          cx="60"
          cy="52"
          r="30"
          fill="var(--lang-ex-soft)"
          stroke="var(--lang-ex)"
          strokeWidth="2.5"
        />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontWeight="800"
          fontSize="20"
          fill="var(--lang-ex)"
        >
          ABC
        </text>
      </motion.g>
      <motion.g {...float(1.2)}>
        <circle
          cx="180"
          cy="62"
          r="30"
          fill="var(--question-soft)"
          stroke="var(--question)"
          strokeWidth="2.5"
        />
        <text
          x="180"
          y="70"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontWeight="800"
          fontSize="19"
          fill="var(--question)"
        >
          1 2 3
        </text>
      </motion.g>
      <motion.g {...float(1.6)}>
        <g transform="translate(266 34)">
          <rect width="60" height="14" rx="3" fill="#1b1b1b" />
          <rect y="14" width="60" height="14" fill="#dd0000" />
          <rect y="28" width="60" height="14" rx="3" fill="#ffce00" />
        </g>
      </motion.g>
      <motion.g {...float(2)}>
        <circle
          cx="318"
          cy="216"
          r="24"
          fill="var(--pronoun-soft)"
          stroke="var(--pronoun)"
          strokeWidth="2.5"
        />
        <text
          x="318"
          y="225"
          textAnchor="middle"
          fontFamily="var(--font-serif)"
          fontWeight="800"
          fontSize="24"
          fill="var(--pronoun)"
        >
          ?
        </text>
      </motion.g>

      {/* ground */}
      <rect x="60" y="350" width="240" height="8" rx="4" fill="var(--border)" />
    </svg>
  );
}
