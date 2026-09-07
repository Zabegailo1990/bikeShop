import type { MenuListProps, MenuStylesProps } from '@/widgets/menu/model/menu.types';
import { styles } from './menu.styles';
import { MenuHeader } from './MenuHeader';
import { MenuOverlay } from './MenuOverlay';
import { MenuItem } from './MenuItem';
import { MenuList as SubMenuList } from './MenuList';
import { useMenuContext } from '../model/menu.context';
import { AnimatePresence, motion } from 'framer-motion';
import type { AnimationConfig } from '@/shared/lib/animations';
import { fade } from '@/shared/lib/animations';

export const MenuList = ({ items, level = 1 }: MenuListProps) => {
    const tw = styles({ level: level as MenuStylesProps['level'] });
    const { hasId, animationList, isOverlay } = useMenuContext();
    const animation: AnimationConfig | undefined = animationList(level);
    const showOverlay: boolean = level === 1 && isOverlay;
    const showHeader: boolean = level <= 2;

    return (
        <motion.div
            className={tw.wrapperList()}
            {...animation}
        >
            {showHeader && <MenuHeader level={level} />}
            <AnimatePresence>
                {showOverlay && (
                    <motion.div {...fade}>
                        <MenuOverlay />
                    </motion.div>
                )}
            </AnimatePresence>
            <ul className={tw.list()}>
                {items.map((item) => (
                    <MenuItem
                        key={item.id}
                        item={item}
                        level={level}
                        subMenu={
                            <AnimatePresence>
                                {item.children && hasId(item.id) && (
                                    <SubMenuList
                                        items={item.children}
                                        level={level + 1}
                                    />
                                )}
                            </AnimatePresence>
                        }
                    />
                ))}
            </ul>
        </motion.div>
    );
};
