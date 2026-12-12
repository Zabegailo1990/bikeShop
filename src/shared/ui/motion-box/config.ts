import type { AnimationType } from './types';
import { accordion } from './presets/accordion';
import { fade } from './presets/fade';
import { leftToRight } from './presets/left-to-right';

export const animations = {
    fade,
    leftToRight,
    accordion,
} satisfies Record<string, AnimationType>;
