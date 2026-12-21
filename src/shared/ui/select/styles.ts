import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: ``,
        trigger: `flex cursor-pointer items-center justify-between overflow-hidden select-none`,
        triggerRow: `flex items-center`,
        triggerIcon: `shrink-0 in-data-popup-open:-rotate-180`,
        placeholder: ``,
        positioner: `z-10`,
        popup: ``,
        list: `w-(--anchor-width) overflow-hidden`,
        item: `flex cursor-pointer items-center overflow-hidden select-none`,
        itemIcon: `shrink-0`,
        itemText: ``,
    },

    variants: {
        unstyled: {
            false: {
                base: ``,
                trigger: ``,
                triggerIcon: ``,
                placeholder: ``,
                popup: ``,
                list: ``,
                item: ``,
                itemIcon: ``,
                itemText: ``,
            },
            true: {},
        },
        animation: {
            fade: {
                popup: `transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0`,
            },
        },
    },

    defaultVariants: {
        unstyled: false,
        animation: 'fade',
    },
});
