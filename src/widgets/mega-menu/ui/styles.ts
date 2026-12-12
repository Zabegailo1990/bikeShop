import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `flex`,
        item: `flex gap-x-[6px]`,
        button: `font-montserrat text-[12px] font-semibold text-[#282828] uppercase`,
        icon: `fill-[#bebebe] w-[10px]`,
    },
});
