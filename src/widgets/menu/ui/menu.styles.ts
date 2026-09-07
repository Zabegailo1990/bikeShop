import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `font-montserrat z-10 h-full w-[300px] bg-[#fff] shadow-[2px_0_8px_rgba(0,0,0,0.25)]`,

        wrapperList: `relative overflow-hidden`,
        list: ``,

        overlay: `absolute inset-0 z-2 bg-black/40`,

        header: `px-[20px] py-[22px]`,
        headerRow: `flex items-center`,
        headerTitle: `text-[17px] leading-[1] font-bold text-[#282828] uppercase`,
        headerButton: `mr-[16px] cursor-pointer`,
        headerIcon: `ui-icon-color-red flex h-[13px] w-[13px]`,

        search: `mt-[22px]`,

        item: `box-border border-t border-[#e3e4eb]`,
        itemButton: `font-montserrat relative flex h-[50px] w-full cursor-pointer items-center pr-[20px] pl-[20px] text-[12px] text-[#282828] uppercase`,
        itemIcon: `absolute top-1/2 right-[20px] h-[10px] w-[10px] -translate-y-1/2 transition-transform duration-300 ease-in-out`,
    },
    variants: {
        level: {
            1: {
                wrapperList: `z-1 h-full bg-[#fff]`,
            },

            2: {
                wrapperList: `absolute inset-0 z-3 h-full w-[298px] bg-[#fff]`,
            },

            3: {
                wrapperList: `bg-[#f7f7f7]`,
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
