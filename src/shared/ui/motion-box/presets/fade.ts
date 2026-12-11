import type { AnimationConfig } from './types';

export const fade: AnimationConfig = {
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
        duration: 0.3,
    },
};
