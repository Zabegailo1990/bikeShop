import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `relative`,
        button: `absolute top-1/2 right-0 z-30 -translate-y-1/2`,
        icon: ``,
        search: `absolute top-1/2 right-0 w-0 -translate-y-1/2 transition-all duration-300 opacity-0`,
    },

    variants: {
        isActive: {
            true: {
                search: `w-[500px] opacity-100`,
            },
            false: {
                search: `w-0 opacity-0`,
            },
        },
    },
});
