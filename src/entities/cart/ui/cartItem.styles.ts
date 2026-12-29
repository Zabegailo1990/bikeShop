import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `flex`,
        img: `mr-[16px] h-[70px] w-[70px]`,
        col: `w-[140px] flex flex-col justify-center`,
        title: `font-roboto text-[12px]`,
        description: `font-roboto text-[14px] text-[#a7aab1]`,
    },
});
