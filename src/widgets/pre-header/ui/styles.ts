import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `bg-[#1e1e1e]`,
        inner: `flex h-[41px] items-center justify-center md:justify-between`,
        rowLeft: `mr-auto hidden md:flex md:items-center md:gap-[48px]`,
        text: `font-montserrat hidden text-[12px] text-[#4c4c4c] md:block`,
        rowRight: `mr-[140px] hidden md:flex md:items-center md:gap-[5px]`,
    },
});
