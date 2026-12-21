import { NavigationMenu } from '@base-ui/react/navigation-menu';
import type { MenuBaseItemProps } from '../model/types';
import { ButtonSmart } from '@/shared/ui/button-smart';
import { Icon } from '@/shared/ui/icon';

export const MenuBaseItem = ({ className, content, item }: MenuBaseItemProps) => {
    const hasChildren = Boolean(item.children?.length);

    if (item.to && !hasChildren) {
        return (
            <NavigationMenu.Item>
                <NavigationMenu.Link render={<ButtonSmart to={item.to} />}>{item.title}</NavigationMenu.Link>
            </NavigationMenu.Item>
        );
    }

    return (
        <NavigationMenu.Item>
            <NavigationMenu.Trigger>{item.title}</NavigationMenu.Trigger>
            <NavigationMenu.Icon>
                <Icon name="arrow-down" />
            </NavigationMenu.Icon>
            <NavigationMenu.Content>{content}</NavigationMenu.Content>
        </NavigationMenu.Item>
    );
};
