import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: '',
        list: 'flex gap-[8px]',
        item: `flex items-center not-last:after:ml-[8px] not-last:after:text-[12px] not-last:after:text-[#555555] not-last:after:content-['/']`,
        link: 'font-montserrat text-[12px] text-[#555555]',
    },
});
