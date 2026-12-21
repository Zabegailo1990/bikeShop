import type { AnimationType } from '../types';

export const accordion: AnimationType = {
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
