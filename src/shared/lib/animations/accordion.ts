import type { AnimationConfig } from './animations.types';

export const accordion: AnimationConfig = {
    initial: {
        height: 0,
        overflow: 'hidden',
    },
    animate: {
        height: 'auto',
        overflow: 'hidden',
    },
    exit: {
        height: 0,
        overflow: 'hidden',
    },
    transition: {
        duration: 0.3,
    },
};
