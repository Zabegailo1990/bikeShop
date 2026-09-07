import { createContext, useContext } from 'react';
import type { MenuProviderProps } from './menu.types';
import type { UseMenu } from './menu.types';
import { useMenu } from './useMenu';

export const MenuContext = createContext<UseMenu | null>(null);

export const MenuProvider = ({ children, closeMenu }: MenuProviderProps) => {
    const menu = useMenu();

    return <MenuContext.Provider value={{ ...menu, closeMenu }}>{children}</MenuContext.Provider>;
};

export const useMenuContext = (): UseMenu => {
    const context = useContext(MenuContext);

    if (!context) {
        throw new Error('useMenuContext must be used within a MenuProvider');
    }
    return context;
};
