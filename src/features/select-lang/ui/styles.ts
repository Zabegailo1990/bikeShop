import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        trigger: `h-[30px] w-[130px] rounded-sm bg-[#232323] px-[10px]`,
        triggerIcon: `w-[8px]`,
        placeholder: `text-[12px] text-[#808080] data-placeholder:text-[#a7a6a6]`,
        list: `rounded-[4px] bg-[#232323]`,
        item: `h-[28px] w-full px-[10px] nth-[2n]:bg-[#232323] nth-[2n+1]:bg-[#282828]`,
        itemIcon: `mr-1.75 w-[16px]`,
        itemText: `text-[12px] text-[#808080]`,
    },
});
