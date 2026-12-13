export interface MegaMenuItem {
    id: string;
    label: string;
    to?: string;
}

interface MegaMenuDropdownMainGroup {
    id: string;
    title: string;
    items: MegaMenuItem[];
}

interface MegaMenuDropdownMainColumn {
    id: string;
    group: MegaMenuDropdownMainGroup[];
}

export interface MegaMenuDropdownMainProps {
    columns: MegaMenuDropdownMainColumn[];
}
