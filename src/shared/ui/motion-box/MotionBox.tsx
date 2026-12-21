import { AnimatePresence, motion } from 'motion/react';
import type { MotionBoxProps } from './types';
import { animations } from './config';

export const MotionBox = ({ children, className, isVisible, animation, style, onExitComplete }: MotionBoxProps) => {
    const selectedAnimation = animation ? animations[animation] : undefined;

    return (
        <AnimatePresence onExitComplete={onExitComplete}>
            {isVisible && (
                <motion.div
                    className={className}
                    style={style}
                    {...selectedAnimation}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
};
