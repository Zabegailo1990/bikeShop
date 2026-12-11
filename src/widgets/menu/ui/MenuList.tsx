import type { MenuListProps, MenuStylesProps } from '@/widgets/menu/model/menu.types';
import { styles } from './menu.styles';
import { MenuHeader } from './MenuHeader';
import { MenuOverlay } from './MenuOverlay';
import { MenuItem } from './MenuItem';
import { MenuList as SubMenuList } from './MenuList';
import { useMenuContext } from '../model/menu.context';
import { MotionBox } from '@/shared/ui/motion-box';

export const MenuList = ({ items, level = 1 }: MenuListProps) => {
    const tw = styles({ level: level as MenuStylesProps['level'] });
    const { hasId, animationList, isOverlay } = useMenuContext();
    const animation = animationList(level);
    const showOverlay: boolean = level === 1 && isOverlay;
    const showHeader: boolean = level <= 2;

    return (
        <div className={tw.inner()}>
            {showHeader && <MenuHeader level={level} />}
            <MotionBox
                animation="fade"
                isVisible={showOverlay}
            >
                <MenuOverlay />
            </MotionBox>
            <ul className={tw.list()}>
                {items?.map((item) => (
                    <MenuItem
                        key={item.id}
                        item={item}
                        level={level}
                        subMenu={
                            <MotionBox
                                className={tw.motionBox()}
                                isVisible={item.children && hasId(item.id)}
                                animation={animation}
                            >
                                <SubMenuList
                                    items={item.children}
                                    level={level + 1}
                                />
                            </MotionBox>
                        }
                    />
                ))}
            </ul>
        </div>
    );
};
