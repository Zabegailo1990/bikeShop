import type { AnimationConfig } from './types';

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
};
