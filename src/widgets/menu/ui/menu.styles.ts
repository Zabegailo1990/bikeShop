import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `font-montserrat z-10 h-full w-[300px] bg-[#fff] shadow-[2px_0_8px_rgba(0,0,0,0.25)]`,

        inner: `relative`,
        motionBox: ``,
        list: ``,

        overlay: `absolute inset-0 z-2 bg-black/40`,

        header: `border-b border-[#e3e4eb] px-[20px] py-[22px]`,
        headerRow: `flex items-center`,
        headerTitle: `text-[17px] leading-[1] font-bold text-[#282828] uppercase`,
        headerButton: `mr-[16px] cursor-pointer`,
        headerIcon: `ui-icon-color-red flex h-[13px] w-[13px]`,

        search: `mt-[22px]`,

        item: ``,
        itemButton: `font-montserrat flex h-[50px] w-full cursor-pointer items-center justify-between border-b border-[#e3e4eb] pr-[20px] pl-[20px] text-[12px] text-[#282828] uppercase`,
        itemIcon: `h-[10px] w-[10px] transition-transform duration-300 ease-in-out`,
    },
    variants: {
        level: {
            1: {
                inner: `z-1 h-full bg-[#fff]`,
                motionBox: `absolute top-0 left-0 z-30 h-full w-[298px]`,
            },

            2: {
                inner: `h-full w-[298px] bg-[#fff]`,
            },

            3: {
                inner: `bg-[#f7f7f7]`,
                itemButton: `pl-[40px] text-[#8f8f8f]`,
            },
        },

        isActive: {
            true: {
                itemIcon: `rotate-90`,
            },
        },
    },
});
