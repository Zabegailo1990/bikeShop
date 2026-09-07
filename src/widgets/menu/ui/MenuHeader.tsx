import { styles } from './menu.styles';
import type { MenuHeaderProps } from '../model/menu.types';
import { useMenuContext } from '../model/menu.context';
import { Icon } from '@/shared/ui/icon';
import { MobileSearch } from '@/features/search';

export const MenuHeader = ({ level }: MenuHeaderProps) => {
    const tw = styles();
    const { title, backToRoot, closeMenu } = useMenuContext();
    const isFirstLevel: boolean = level === 1;
    const isSecondLevel: boolean = level === 2;
    const showTitle: string = isSecondLevel ? title : 'menu';

    const handleClick = () => {
        if (isFirstLevel) closeMenu();
        if (isSecondLevel) backToRoot();
    };

    return (
        <div className={tw.header()}>
            <div className={tw.headerRow()}>
                <button
                    type="button"
                    onClick={handleClick}
                    className={tw.headerButton()}
                >
                    {isFirstLevel && (
                        <Icon
                            className={tw.headerIcon()}
                            name="close"
                            color="red"
                        />
                    )}
                    {isSecondLevel && (
                        <Icon
                            className={tw.headerIcon()}
                            name="arrow-left"
                            color="red"
                        />
                    )}
                </button>
                <h2 className={tw.headerTitle()}>{showTitle}</h2>
            </div>
            {isFirstLevel && <MobileSearch className={tw.search()} />}
        </div>
    );
};
