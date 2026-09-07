import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        button: `absolute top-1/2 right-[4px] flex h-[36px] w-[36px] -translate-y-1/2 transform cursor-pointer items-center justify-center rounded-full transition-all duration-800 hover:bg-[#e1e4ed]`,
        icon: `flex h-[16px] w-[16px]`,
    },
});
