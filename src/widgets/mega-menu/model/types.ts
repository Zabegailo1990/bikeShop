export interface MegaMenuItem {
    id: string;
    label: string;
    to?: string;
}

export interface MegaMenuDropdownMainProps extends MegaMenuItem {
    title: string;
}
