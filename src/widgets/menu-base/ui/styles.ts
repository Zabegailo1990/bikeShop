import { tv } from 'tailwind-variants';

//prettier-ignore
const rootBaseUiStyles = `min-w-max`;

//prettier-ignore
const portalBaseUiStyles = `pointer-events-none absolute inset-0 overflow-x-clip z-10`;

//prettier-ignore
const positionerBaseUiStyles = `
    my-0 mx-auto
    pointer-events-auto
    h-[var(--positioner-height)] 
    w-[var(--positioner-width)] 
    max-w-[var(--available-width)] 
    transition-[top,left,right,bottom] 
    duration-[var(--duration)] 
    ease-[var(--easing)] 
    before:absolute before:content-[''] 
    data-instant:transition-none 
    data-[side=bottom]:before:top-[-10px] 
    data-[side=bottom]:before:right-0 
    data-[side=bottom]:before:left-0 
    data-[side=bottom]:before:h-2.5 
    data-[side=left]:before:top-0 
    data-[side=left]:before:right-[-10px] 
    data-[side=left]:before:bottom-0 
    data-[side=left]:before:w-2.5 
    data-[side=right]:before:top-0 
    data-[side=right]:before:bottom-0 
    data-[side=right]:before:left-[-10px] 
    data-[side=right]:before:w-2.5 
    data-[side=top]:before:right-0 
    data-[side=top]:before:bottom-[-10px] 
    data-[side=top]:before:left-0 
    data-[side=top]:before:h-2.5
    [--duration:0.35s] 
    [--easing:cubic-bezier(0.22,1,0.36,1)]
`;

//prettier-ignore
const popupBaseUiStyles = `
    relative 
    h-[var(--popup-height)] 
    w-[var(--popup-width)] 
    origin-[var(--transform-origin)] 
    rounded-[5px] 
    bg-white 
    shadow-lg 
    ring-1 
    shadow-black/12 
    ring-black/10 
    transition-[opacity,transform,width,height,scale] 
    duration-[var(--duration)] ease-[var(--easing)] 
    outline-none 
    data-ending-style:scale-90 
    data-ending-style:opacity-0 
    data-ending-style:duration-150 
    data-ending-style:ease-[ease] 
    data-starting-style:scale-90 
    data-starting-style:opacity-0
`;
//prettier-ignore
const contentBaseUiStyles = `
    w-max max-w-[calc(100vw-40px)]
    transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)]
    data-starting-style:opacity-0 data-ending-style:opacity-0
    data-starting-style:data-[activation-direction=left]:translate-x-[-50%]
    data-starting-style:data-[activation-direction=right]:translate-x-[50%]
    data-ending-style:data-[activation-direction=left]:translate-x-[50%]
    data-ending-style:data-[activation-direction=right]:translate-x-[-50%]
`;

//prettier-ignore
const contentNestedBaseUiStyles = `
    transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)]
    data-starting-style:opacity-0 data-ending-style:opacity-0
`;

//prettier-ignore
const arrowBaseUiStyles = `
    relative 
    block 
    h-1.5 
    w-3 
    overflow-clip 
    transition-[left,right] 
    duration-[var(--duration)] 
    ease-[var(--easing)] 
    before:absolute 
    before:bottom-0 
    before:left-1/2 
    before:block 
    before:h-[calc(6px*sqrt(2))] 
    before:w-[calc(6px*sqrt(2))] 
    before:-translate-x-1/2 
    before:translate-y-1/2 
    before:rotate-45 
    before:border 
    before:border-[#e8e8e8] 
    before:bg-white 
    before:content-[''] 
    data-[side=bottom]:top-[-6px] 
    data-[side=left]:right-[-9px] 
    data-[side=left]:rotate-90 
    data-[side=right]:left-[-9px] 
    data-[side=right]:-rotate-90 
    data-[side=top]:bottom-[-6px] 
    data-[side=top]:rotate-180 
`;

const viewportBaseUiStyles = `relative h-full w-full overflow-hidden`;

export const styles = tv({
    slots: {
        wrapper: `pointer-events-none absolute inset-0 -z-10 flex items-center`,
        base: rootBaseUiStyles,
        list: `flex`,
        item: ``,
        trigger: `flex w-full items-center justify-between transition-colors`,
        icon: `h-[8px] w-[8px] fill-[#bebebe]`,
        portal: portalBaseUiStyles,
        positioner: positionerBaseUiStyles,
        popup: popupBaseUiStyles,
        viewport: viewportBaseUiStyles,
        arrow: ``,
        content: ``,
    },

    variants: {
        nested: {
            false: {
                trigger: `font-montserrat gap-x-[6px] px-[12px] text-[12px] font-semibold text-[#282828] uppercase`,
                icon: `in-data-popup-open:-rotate-180`,
                arrow: arrowBaseUiStyles,
                content: contentBaseUiStyles,
            },

            true: {
                list: `w-[210px] flex-col`,
                item: `border-[#e8e8e8] not-last:border-b-[1px]`,
                trigger: `font-open-sans h-[36px] px-[12px] text-[11px] text-[#5c5c5c] hover:text-[#030100] data-popup-open:text-[#030100]`,
                icon: '-rotate-90 in-data-popup-open:fill-[#ce4942]',
                content: contentNestedBaseUiStyles,
            },
        },
    },

    defaultVariants: {
        nested: false,
    },
});

//Для MenuBaseMegaList
export const megaListStyles = tv({
    slots: {
        base: `h-[468px] w-[940px] lg:w-[1170px]`,
        inner: `flex gap-x-[34px] p-[20px]`,
        column: ``,
        group: `font-open-sans not-last:mb-[30px]`,
        title: `font-montserrat mb-[8px] text-[12px] font-medium text-[#1e1e1e] uppercase`,
        list: ``,
        item: `flex items-center text-[11px] not-last:mb-[8px]`,
        button: `font-open-sans text-[#5c5c5c]`,
    },
});

//для MenuBaseBadge
export const MenuBaseBadgeStyles = tv({
    slots: {
        base: `font-open-sans pointer-events-none relative ml-[14px] inline-flex h-[16px] w-[26px] items-center justify-center rounded-[2px] text-[11px] text-white before:absolute before:left-0 before:h-[4px] before:w-[4px] before:-translate-x-1/2 before:rotate-45 before:bg-amber-300`,
    },
    variants: {
        flag: {
            sale: `bg-[#74b65f] before:bg-[#74b65f]`,
            hot: `bg-[#d24a43] before:bg-[#d24a43]`,
            new: `bg-[#6ac0f3] before:bg-[#6ac0f3]`,
        },
    },
});
