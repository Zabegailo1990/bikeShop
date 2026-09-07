import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `flex h-[30px] w-[94px] cursor-pointer items-center justify-center gap-[6px] rounded-[2px] bg-[#232323]`,
        label: `text-[12px] text-[#808080]`,
        icon: `w-[12px]`,
    },
    variants: {
        hasItems: {
            true: {
                icon: `fill-[#d24a43]`,
            },
            false: {
                icon: `fill-[#5a5959]`
            }
        },
    },
});
