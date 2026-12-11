import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: 'flex items-end',
        title: 'font-montserrat mr-[5px] text-[17px] leading-none font-bold text-[#282828] uppercase',
        decor: 'relative h-[26px] w-[45px] bg-[#ffde00] [clip-path:polygon(0%_0%,100%_0%,100%_79.62%,14.7%_79.62%,0%_100%)]',
        label: 'font-montserrat absolute top-[3px] left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap text-[#282828] uppercase',
    },
});
