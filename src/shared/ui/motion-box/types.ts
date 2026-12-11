import type { MotionProps } from 'framer-motion';
import { animations } from './config';

export type AnimationType = Pick<MotionProps, 'initial' | 'animate' | 'exit' | 'transition'>;

export interface MotionBoxProps {
    className?: string;
    children: React.ReactNode;
    isVisible?: boolean;
    animation?: keyof typeof animations;
}
