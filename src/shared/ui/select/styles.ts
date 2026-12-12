import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: 'w-fit relative',
        trigger: 'flex cursor-pointer items-center',
        icon: '',
        placeholder: '',
        arrow: 'ml-auto h-auto w-2',
        wrapperList: 'absolute z-9999 w-fit overflow-hidden bg-amber-200',
        list: '',
        option: 'cursor-pointer',
        value: '',
    },

    variants: {
        variant: {
            dark: {
                trigger: 'h-7.5 w-32.5 rounded-sm bg-[#232323] px-2.75 overflow-hidden',
                placeholder: 'text-[12px] text-[#808080]',
                wrapperList: 'rounded-sm',
                option: 'flex h-7 w-32.5 items-center px-2.75 nth-[2n]:bg-[#232323] nth-[2n+1]:bg-[#282828]',
                value: 'text-[12px] text-[#808080]',
            },
        },

        hasIcon: {
            true: {
                icon: 'mr-1.75',
            },
        },

        isOpen: {
            true: {
                arrow: '-rotate-180',
            },
        },

        isCurrentOption: {
            true: {
                option: 'border border-[#ffffff]',
            },
        },
    },

    defaultVariants: {
        variant: 'dark',
    },
});
