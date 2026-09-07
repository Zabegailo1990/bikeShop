import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `relative`,
        menu: `fixed top-0 left-0 z-50 h-full`,
    },
});
