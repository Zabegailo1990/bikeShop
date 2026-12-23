import { NavigationMenu } from '@base-ui/react/navigation-menu';
import type { MenuBaseItemProps } from '../model/types';
import { Icon } from '@/shared/ui/icon';
import { MenuBaseRecursiveList } from './MenuBaseRecursiveList';
import { Link } from 'react-router-dom';
import { styles } from './styles';

export const MenuBaseItem = ({ className, item, nested }: MenuBaseItemProps) => {
    const tw = styles({ nested });

    if (item.to && !item.children?.length) {
        return (
            <NavigationMenu.Item className={className}>
                <NavigationMenu.Link
                    render={
                        <Link
                            className={tw.trigger()}
                            to={item.to}
                        />
                    }
                >
                    {item.title}
                </NavigationMenu.Link>
            </NavigationMenu.Item>
        );
    }

    if (item.children && item.children?.length) {
        return (
            <NavigationMenu.Item className={className}>
                <NavigationMenu.Trigger className={tw.trigger()}>
                    {item.title}
                    <NavigationMenu.Icon>
                        <Icon
                            className={tw.icon()}
                            name="arrow-down"
                        />
                    </NavigationMenu.Icon>
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className={tw.content()}>
                    <MenuBaseRecursiveList
                        items={item.children}
                        nested
                    />
                </NavigationMenu.Content>
            </NavigationMenu.Item>
        );
    }

    return null;
};
