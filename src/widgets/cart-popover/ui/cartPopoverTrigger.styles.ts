import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `font-montserrat flex items-center gap-x-[4px] text-[12px] font-medium text-[#282828] uppercase`,
        row: `flex items-center gap-x-[8px]`,
        icon: `h-[14px] w-[16px] fill-[#282828]`,
        title: ``,
        sepotator: `text-[#c3c3c3]`,
        total: ``,
    },
});
