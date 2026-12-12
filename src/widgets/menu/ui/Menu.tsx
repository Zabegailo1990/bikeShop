import { styles } from './styles';
import { MENU_ITEMS } from '../model/config';
import { MenuList } from './MenuList';
import type { MenuProps } from '../model/types';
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
