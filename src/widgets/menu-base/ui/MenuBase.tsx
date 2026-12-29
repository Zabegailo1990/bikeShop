import type { MenuBaseProps } from '../model/types';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { MenuBaseItem } from './MenuBaseItem';
import { MENU_BASE_ITEMS } from '../config/nested-lists';
import { MenuBaseMegaList } from './MenuBaseMegaList';
import { styles } from './styles';

export const MenuBase = ({ className }: MenuBaseProps) => {
    const tw = styles();

    return (
        <NavigationMenu.Root className={tw.base({ className })}>
            <NavigationMenu.List className={tw.list()}>
                {MENU_BASE_ITEMS.map((item) => (
                    <MenuBaseItem
                        className={tw.item()}
                        key={item.id}
                        item={item}
                        content={item.title === 'demos' && <MenuBaseMegaList />}
                    />
                ))}
            </NavigationMenu.List>

            <NavigationMenu.Portal className={tw.portal()}>
                <NavigationMenu.Positioner
                    className={tw.positioner()}
                    sideOffset={10}
                    align="start"
                    collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
                >
                    <NavigationMenu.Popup className={tw.popup()}>
                        <NavigationMenu.Arrow className={tw.arrow()} />
                        <NavigationMenu.Viewport className={tw.viewport()} />
                    </NavigationMenu.Popup>
                </NavigationMenu.Positioner>
            </NavigationMenu.Portal>
        </NavigationMenu.Root>
    );
};
