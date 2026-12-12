import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `transition-background duration-300`,
    },

    variants: {
        isActive: {
            base: `fixed inset-0 z-[100] bg-black/50`,
        },
    },
});
