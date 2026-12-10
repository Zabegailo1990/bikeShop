import { styles } from './menu.styles';
import { MENU_ITEMS } from '../model/menu.items';
import { MenuList } from './MenuList';
import type { MenuProps } from '../model/menu.types';
import { MenuProvider } from '../model/menu.context';

export const Menu = ({ className, onClose, ref }: MenuProps) => {
    const tw = styles();

    return (
        <div
            className={tw.base({ class: className })}
            ref={ref}
        >
            <MenuProvider closeMenu={onClose}>
                <MenuList items={MENU_ITEMS} />
            </MenuProvider>
        </div>
    );
};
