import type { ReactNode } from 'react';

interface MenuBaseNode {
    id: string;
    title: string;
    to?: string;
    children?: MenuBaseNode[];
}

export interface MenuBaseItemProps {
    className?: string;
    content?: ReactNode;
    item: MenuBaseNode;
}
