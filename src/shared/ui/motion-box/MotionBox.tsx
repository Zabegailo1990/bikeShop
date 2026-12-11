import { AnimatePresence, motion } from 'framer-motion';
import type { MotionBoxProps } from './types';
import { animations } from './config';

export const MotionBox = ({ children, className, isVisible, animation }: MotionBoxProps) => {
    const selectedAnimation = animation ? animations[animation] : undefined;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className={className}
                    {...selectedAnimation}
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
};
