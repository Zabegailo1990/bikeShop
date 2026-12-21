import type { MotionProps, MotionStyle } from 'framer-motion';
import { animations } from './config';

export type AnimationType = Pick<MotionProps, 'initial' | 'animate' | 'exit' | 'transition'>;

export interface MotionBoxProps {
    className?: string;
    children: React.ReactNode;
    isVisible?: boolean;
    style?: MotionStyle;
    animation?: keyof typeof animations;
    onExitComplete?: () => void;
}
