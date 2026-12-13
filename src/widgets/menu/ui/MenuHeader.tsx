import { styles } from './styles';
import type { MenuHeaderProps } from '../model/types';
import { useMenuContext } from '../model/menu.context';
import { MobileSearch } from '@/features/search';
import { Icon, type IconNames } from '@/shared/ui/icon';

export const MenuHeader = ({ level }: MenuHeaderProps) => {
    const tw = styles();
    const { title, backToRoot, closeMenu } = useMenuContext();
    const isFirstLevel: boolean = level === 1;
    const showTitle: string = isFirstLevel ? 'menu' : title;
    const iconName: IconNames = isFirstLevel ? 'close' : 'arrow-left';

    const handleClick = () => {
        isFirstLevel ? closeMenu() : backToRoot();
    };

    return (
        <div className={tw.header()}>
            <div className={tw.headerRow()}>
                <button
                    type="button"
                    onClick={handleClick}
                    className={tw.headerButton()}
                >
                    <Icon
                        className={tw.headerIcon()}
                        name={iconName}
                        color="red"
                    />
                </button>
                <h2 className={tw.headerTitle()}>{showTitle}</h2>
            </div>
            {isFirstLevel && <MobileSearch className={tw.search()} />}
        </div>
    );
};
