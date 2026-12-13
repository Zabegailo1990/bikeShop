import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `flex gap-x-[24px]`,
        item: `relative flex items-center gap-x-[6px]`,
        button: `font-montserrat text-[12px] font-semibold text-[#282828] uppercase`,
        icon: `h-[8px] w-[8px] fill-[#bebebe]`,

        mainDropdown: `absolute top-full left-0 h-[468px] w-[1170px] bg-white shadow-lg z-20`,
        mainDropdownTitle: ``,
        mainDropdownList: ``,
        mainDropdownItem: ``,
        mainDropdownButton: ``,

        simpleDopdown: ``,
    },
});
