import { MenuBaseBadgeStyles } from './styles';
import type { MenuBaseBadgeProps } from '../model/types';

export const MenuBaseBadge = ({ flag }: MenuBaseBadgeProps) => {
    const tw = MenuBaseBadgeStyles({ flag });

    return <span className={tw.base()}>{flag}</span>;
};
