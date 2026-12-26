import type { MenuBaseNestedListProps } from '../model/types';
import { styles } from './styles';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { MenuBaseItem } from './MenuBaseItem';

export const MenuBaseNestedList = ({ items, nested }: MenuBaseNestedListProps) => {
    const tw = styles({ nested });

    return (
        <NavigationMenu.Root
            render={<div />}
            orientation="vertical"
        >
            <NavigationMenu.List className={tw.list()}>
                {items.map((item) => (
                    <MenuBaseItem
                        className={tw.item()}
                        nested
                        key={item.id}
                        item={item}
                    />
                ))}
            </NavigationMenu.List>

            <NavigationMenu.Portal className={tw.portal()}>
                <NavigationMenu.Positioner
                    className={tw.positioner()}
                    sideOffset={-4}
                    align="start"
                    side="right"
                    collisionPadding={{ top: 5, bottom: 5, left: 20, right: 20 }}
                >
                    <NavigationMenu.Popup className={tw.popup()}>
                        <NavigationMenu.Viewport className={tw.viewport()} />
                    </NavigationMenu.Popup>
                </NavigationMenu.Positioner>
            </NavigationMenu.Portal>
        </NavigationMenu.Root>
    );
};
