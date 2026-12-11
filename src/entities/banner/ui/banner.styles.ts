import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `relative h-[200px] max-w-[870px] overflow-hidden rounded-[4px] md:h-[480px]`,
        img: `absolute inset-0 h-full w-full object-cover`,
        inner: `relative flex h-full w-full items-end justify-between p-[10px] md:p-[26px]`,
        col: ``,
        title: `text-[20px] font-bold text-[#fff] uppercase md:text-[30px]`,
        text: `text-[12px] text-[#fff] md:text-[16px]`,
        button: `w-[128px] gap-[22px] md:w-[152px]`,
        icon: `w-[6px]`,
    },
});
