import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `border-b border-[#eeeeee]`,
        inner: `flex h-[74px] items-center justify-between`,
        button: `cursor-pointer`,
        iconMenu: `h-[14px] w-[18px]`,
        logo: `translate-y-[-4px]`,
        iconBag: ``,
    },
});
