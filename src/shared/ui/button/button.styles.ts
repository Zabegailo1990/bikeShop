import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: 'font-montserrat inline-flex cursor-pointer items-center justify-center rounded-full font-bold',
    },

    variants: {
        theme: {
            primary: {
                base: 'bg-[#ffde00] text-[10px] uppercase',
            },

            free: {
                base: '',
            },
        },

        size: {
            sm: {
                base: `h-[37px]`,
            },
            md: {
                base: `h-[40px] text-[10px] md:h-[47px] md:text-[12px]`,
            },
            lg: {
                base: `h-[47px] text-[12px]`,
            },
        },

        disabled: {
            true: '',
            false: '',
        },
    },

    compoundVariants: [{}],
});
