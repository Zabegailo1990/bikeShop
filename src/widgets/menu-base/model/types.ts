import type { ReactNode } from 'react';

interface MenuBaseChildren {
    id: string;
    title: string;
    to?: string;
    children?: MenuBaseChildren[];
}

export interface MenuBaseRecursiveListProps {
    items: MenuBaseChildren[];
    nested?: boolean;
}

export interface MenuBaseItemProps {
    className?: string;
    nested?: boolean;
    content?: ReactNode;
    item: MenuBaseChildren;
}
