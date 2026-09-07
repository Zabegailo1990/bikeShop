import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        input: `relative h-[44px] overflow-hidden rounded-full *:box-border`,
        field: `h-full w-full text-[12px] outline-0`,
    },

    variants: {
        theme: {
            dark: {
                input: `bg-[#181818] shadow-[inset_1px_1px_1px_rgba(0,0,0,0.59),_1px_1px_1px_rgba(255,255,255,0.05)]`,
                field: `text-[#fff] outline-0 placeholder:text-[#fff]`,
            },
            gray: {
                input: `bg-[#eff0f4] shadow-[inset_1px_1px_1px_rgba(225,228,237,0.59)]`,
                field: `text-[#8a8e98] outline-0 placeholder:text-[#8a8e98]`,
            },
        },

        hasSlot: {
            true: {
                field: `pr-[58px] pl-[20px]`,
            },
            false: {
                field: `px-[20px]`,
            },
        },
    },

    defaultVariants: {
        hasSlot: false,
    },
});
