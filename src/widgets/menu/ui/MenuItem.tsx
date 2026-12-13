import type { MenuItemProps, MenuStylesProps } from '@/widgets/menu/model/types';
import { styles } from './styles';
import { Icon } from '@/shared/ui/icon';
import { ButtonSmart } from '@/shared/ui/button-smart';
import { useMenuContext } from '../model/menu.context';

export const MenuItem = ({ item, level, subMenu }: MenuItemProps) => {
    const { toggleItem, hasId } = useMenuContext();
    const tw = styles({ level: level as MenuStylesProps['level'] });
    const hasSubMenu: boolean = Boolean(item.children?.length);
    const isActive: boolean = hasId(item.id);

    return (
        <li className={tw.item()}>
            <ButtonSmart
                className={tw.itemButton()}
                to={item.to}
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
            </ButtonSmart>
            {subMenu}
        </li>
    );
};
