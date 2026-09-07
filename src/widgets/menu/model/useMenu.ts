import { useState } from 'react';
import type { MenuItem, MenuOpenItems, UseMenu } from './menu.types';
import { accordion, leftToRight } from '@/shared/lib/animations';
import type { AnimationConfig } from '@/shared/lib/animations';

export function useMenu(): UseMenu {
    const [openItems, setOpenItems] = useState<MenuOpenItems[]>([]);
    const [title, setTitle] = useState<string>('');
    const isOverlay: boolean = openItems.some((item) => item.hasChildren);

    const addItem = (item: MenuItem, level: number): void => {
        setOpenItems((prev) => [
            ...prev,
            {
                id: item.id,
                level,
                hasChildren: Boolean(item.children?.length),
            },
        ]);
    };

    const hasId = (id: string): boolean => {
        return openItems.some((item) => item.id === id);
    };

    const hasLevel = (level: number): boolean => {
        return openItems.some((item) => item.level === level);
    };

    const setHeaderTitle = (item: MenuItem, level: number): void => {
        if (level === 1 && item.children?.length) setTitle(item.title);
    };

    const closeByLevel = (level: number): void => {
        setOpenItems((prev) => prev.filter((item) => item.level < level));
    };

    const backToRoot = (): void => {
        setOpenItems([]);
    };

    const animationList = (level: number): AnimationConfig | undefined => {
        if (level === 2) return leftToRight;
        if (level === 3) return accordion;
        return undefined;
    };

    const toggleItem = (item: MenuItem, level: number): void => {
        setHeaderTitle(item, level);

        if (!hasLevel(level)) {
            addItem(item, level);
            return;
        }

        if (!hasId(item.id)) {
            closeByLevel(level);
            addItem(item, level);
            return;
        }

        closeByLevel(level);
    };

    const closeMenu = (): void => {};

    return {
        openItems,
        isOverlay,
        title,
        toggleItem,
        hasId,
        hasLevel,
        closeByLevel,
        backToRoot,
        animationList,
        closeMenu,
    };
}
