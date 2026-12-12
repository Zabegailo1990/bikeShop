import { styles } from './styles';
import { ButtonSmart } from '@/shared/ui/button-smart';
import { Icon } from '@/shared/ui/icon';

const tw = styles();

export const MegaMenu = () => {
    return (
        <ul className={tw.base()}>
            <li className={tw.item()}>
                <ButtonSmart className={tw.button()} type="button">
                    demos
                </ButtonSmart>
                <Icon
                    className={tw.icon()}
                    name="arrow-down"
                />
            </li>
        </ul>
    );
};
