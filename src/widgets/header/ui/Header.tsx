import { styles } from './header.styles';
import type { HeaderProps } from '../model/header.types';
import { Container } from '@/shared/ui/container';
import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';
import { DesktopSearch } from '@/features/search';

export const Header = ({ onOpen }: HeaderProps) => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <Container>
                <div className={tw.inner()}>
                    <button
                        className={tw.button()}
                        type="button"
                        onClick={onOpen}
                    >
                        <Icon
                            className={tw.iconMenu()}
                            name="menu"
                        />
                    </button>
                    <Logo className={tw.logo()} />
                    <DesktopSearch />
                    <button
                        className={tw.button()}
                        type="button"
                    >
                       <Icon
                            className={tw.iconMenu()}
                            name="shopping-bag"
                        /> 
                    </button>
                </div>
            </Container>
        </div>
    );
};
