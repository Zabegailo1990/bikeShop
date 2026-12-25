import { NavigationMenu } from '@base-ui/react/navigation-menu';
import type { MenuBaseItemProps } from '../model/types';
import { Icon } from '@/shared/ui/icon';
import { MenuBaseNestedList } from './MenuBaseNestedList';
import { Link } from 'react-router-dom';
import { styles } from './styles';

export const MenuBaseItem = ({ className, content, item, nested }: MenuBaseItemProps) => {
    const tw = styles({ nested });
    const hasChildren = Boolean(item.children?.length);

    if (item.to && !hasChildren && !content) {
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

    if (hasChildren || content) {
        return (
            <NavigationMenu.Item
                className={className}
                value={item.title}
            >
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
                    {content || (
                        <MenuBaseNestedList
                            items={item.children!}
                            nested
                        />
                    )}
                </NavigationMenu.Content>
            </NavigationMenu.Item>
        );
    }

    return null;
};
