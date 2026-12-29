import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `border-b border-[#eeeeee]`,
        inner: `relative flex h-[74px] items-center justify-between`,
        button: `cursor-pointer md:hidden`,
        iconMenu: `h-[14px] w-[18px]`,
        row: `flex items-center`,
        logo: `translate-y-[-4px] md:mr-[60px]`,
        menuBase: `hidden md:block`,
        cartPopover: ``,
        loginPopover: ``,
    },
});
