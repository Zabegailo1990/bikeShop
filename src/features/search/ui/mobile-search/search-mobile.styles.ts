import { tv } from 'tailwind-variants';
import { styles as searchBaseStyles } from '../search-base.styles';

export const styles = tv({
    extend: searchBaseStyles,
    slots: {
        base: `rounded-full bg-[#eff0f4] shadow-[inset_1px_1px_1px_rgba(225,228,237,1)] transition-shadow duration-300`,
        input: `font-roboto rounded-full pr-[46px] pl-[19px] text-[12px] outline-none placeholder:text-[12px]`,
        button: `absolute top-1/2 right-[4px] flex h-[38px] w-[38px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:bg-[#dddddd]`,
        icon: `h-[14px] w-[14px]`,
    },

    variants: {
        isActive: {
            true: {
                base: `shadow-[inset_0_0_0_1px_rgba(255,193,7,0.5)]`,
            },
        },
    },
});
