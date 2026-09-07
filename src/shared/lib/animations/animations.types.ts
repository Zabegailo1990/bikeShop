import type { MotionProps } from 'framer-motion';

export type AnimationConfig = Pick<
    MotionProps,
    'initial' | 'animate' | 'exit' | 'transition'
>;
