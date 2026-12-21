import type { AnimationType } from '../types';

export const leftToRight: AnimationType = {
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
