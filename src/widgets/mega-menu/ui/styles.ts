import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `flex gap-x-[24px]`,
        item: `relative flex items-center gap-x-[6px]`,
        button: `font-montserrat text-[12px] font-semibold text-[#282828] uppercase`,
        icon: `h-[8px] w-[8px] fill-[#bebebe]`,

        mainDropdownMotion: `absolute top-full left-[-206px] z-20`,
        mainDropdown: `rounded-[5px] h-[468px] w-[940px] bg-white p-[20px] shadow-lg`,
        mainDropdownInner: `flex gap-x-[34px]`,
        mainDropdownColumn: ``,
        mainDropdownGroup: `not-last:mb-[30px] font-open-sans`,
        mainDropdownTitle: `font-montserrat mb-[8px] text-[12px] font-medium text-[#1e1e1e]`,
        mainDropdownList: ``,
        mainDropdownItem: `text-[11px] not-last:mb-[8px]`,
        mainDropdownButton: `font-open-sans text-[#5c5c5c]`,

        simpleDopdown: ``,
    },
});
