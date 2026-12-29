import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: ``,
        trigger: ``,
        title: ``,
        description: ``,
        positioner: ``,
        arrow: `relative block h-1.5 w-3 overflow-clip drop-shadow-[0_0_12px_rgba(0,0,0,0.15)] before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:[transform:translate(-50%,50%)_rotate(45deg)] before:border before:border-[#e3e3e3] before:bg-white before:content-[''] data-[side=bottom]:top-[-6px] data-[side=left]:right-[-9px] data-[side=left]:rotate-90 data-[side=right]:left-[-9px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-6px] data-[side=top]:rotate-180`,
        popup: `boreder relative h-[var(--popup-height,auto)] w-[var(--popup-width,auto)] max-w-[500px] origin-[var(--transform-origin)] rounded-[5px] border-[#e3e3e3] bg-white shadow-lg ring-1 ring-black/10 transition-[scale,opacity] duration-100 ease-out outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0`,
    },
});
