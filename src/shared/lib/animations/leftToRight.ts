import type { AnimationConfig } from './animations.types';

export const leftToRight: AnimationConfig = {
    initial: {
        x: '-100%',
    },
    animate: {
        x: 0,
    },
    exit: {
        x: '-100%',
    },
    transition: {
        duration: 0.3,
    },
} as const;
