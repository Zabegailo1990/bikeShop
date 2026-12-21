import type { AnimationType } from '../types';

export const fade: AnimationType = {
    initial: {
        opacity: 0,
    },
    animate: {
        opacity: 1,
    },
    exit: {
        opacity: 0,
    },
    transition: {
        duration: 1,
    },
};
