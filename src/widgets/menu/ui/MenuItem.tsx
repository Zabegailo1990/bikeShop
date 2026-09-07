import type { MenuItemProps, MenuStylesProps } from '@/widgets/menu/model/menu.types';
import { styles } from './menu.styles';
import { Icon } from '@/shared/ui/icon';
import { Link } from 'react-router-dom';
import { useMenuContext } from '../model/menu.context';

export const MenuItem = ({ item, level, subMenu }: MenuItemProps) => {
    const { toggleItem, hasId } = useMenuContext();
    const tw = styles({ level: level as MenuStylesProps['level'] });
    const hasSubMenu: boolean = Boolean(item.children?.length);
    const isActive: boolean = hasId(item.id);

    return (
        <li className={tw.item()}>
            {item.to ? (
                <Link
                    className={tw.itemButton()}
                    to={item.to}
                    onClick={() => toggleItem(item, level)}
                >
                    {item.title}
                </Link>
            ) : (
                <button
                    className={tw.itemButton()}
                    type="button"
                    onClick={() => toggleItem(item, level)}
                >
                    {item.title}
                    {hasSubMenu && (
                        <Icon
                            className={tw.itemIcon({ isActive })}
                            name="arrow-right"
                            color="light"
                        />
                    )}
                </button>
            )}
            {subMenu}
        </li>
    );
};
