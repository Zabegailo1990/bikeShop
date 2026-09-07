import type { AnimationConfig } from './animations.types';

export const accordion: AnimationConfig = {
    initial: {
        height: 0,
        overflow: 'hidden',
    },
    animate: {
        height: 'auto',
    },
    exit: {
        height: 0,
    },
    transition: {
        duration: 0.3,
    },
} as const;
