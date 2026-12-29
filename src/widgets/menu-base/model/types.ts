import type { ReactNode } from 'react';

interface MenuBaseChildren {
    id: string;
    title: string;
    to?: string;
    children?: MenuBaseChildren[];
}

export interface MenuBaseNestedListProps {
    items: MenuBaseChildren[];
    nested?: boolean;
}

export interface MenuBaseItemProps {
    className?: string;
    nested?: boolean;
    content?: ReactNode;
    item: MenuBaseChildren;
}

//MenuBaseBadge
export interface MenuBaseBadgeProps {
    flag?: 'sale' | 'new' | 'hot';
}

//MegaList
export interface MegaMenuLink {
    id: string;
    title: string;
    to: string;
    badge?: MenuBaseBadgeProps['flag'];
}

export interface MegaMenuGroup {
    id: string;
    title: string;
    children: MegaMenuLink[];
}

export interface MegaMenuColumn {
    id: string;
    group: MegaMenuGroup[];
}

//MenuBase
export interface MenuBaseProps {
    className?: string;
}
