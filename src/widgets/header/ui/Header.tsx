import { styles } from './styles';
import type { HeaderProps } from '../model/types';
import { Container } from '@/shared/ui/container';
import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';

export const Header = ({ onOpen, megaMenuSlot }: HeaderProps) => {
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
                    <div className={tw.row()}>
                        <Logo className={tw.logo()} />
                        {megaMenuSlot}
                    </div>
                </div>
            </Container>
        </div>
    );
};
