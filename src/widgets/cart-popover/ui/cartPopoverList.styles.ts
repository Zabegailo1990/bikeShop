import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: `h-[304px] w-[320px] overflow-hidden rounded-[5px] bg-white`,
        list: ``,
        item: `border-[#eaedf4] p-[16px] not-last:border-b`,
    },
});
