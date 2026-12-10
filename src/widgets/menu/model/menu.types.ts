import type { AnimationConfig } from '@/shared/lib/animations';
import type { styles } from '../ui/menu.styles';
import type { VariantProps } from 'tailwind-variants';
import type { RefObject } from 'react';

export type MenuStylesProps = VariantProps<typeof styles>;

export type MenuItem = {
    id: string;
    title: string;
    to?: string;
    children?: MenuItem[];
};

export type MenuProps = {
    className?: string;
    ref: RefObject<HTMLDivElement | null>;
    onClose: () => void;
};

export type MenuHeaderProps = {
    level: number;
};

export type MenuListProps = {
    items: MenuItem[];
    level?: number;
};

export type MenuItemProps = {
    item: MenuItem;
    level: number;
    subMenu?: React.ReactNode;
};

export type MenuOpenItems = {
    id: string;
    level: number;
    hasChildren: boolean;
};

export type UseMenu = {
    openItems: MenuOpenItems[];
    isOverlay: boolean;
    title: string;
    toggleItem: (item: MenuItem, level: number) => void;
    hasId: (id: string) => boolean;
    hasLevel: (level: number) => boolean;
    closeByLevel: (level: number) => void;
    backToRoot: () => void;
    animationList: (level: number) => AnimationConfig | undefined;
    closeMenu: () => void;
};

export type MenuProviderProps = {
    children: React.ReactNode;
    closeMenu: () => void;
};
