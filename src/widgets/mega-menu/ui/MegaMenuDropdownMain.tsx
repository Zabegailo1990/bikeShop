import { styles } from './styles';
import { ButtonSmart } from '@/shared/ui/button-smart';
import type { MegaMenuDropdownMainProps } from '../model/types';

const tw = styles();

export const MegaMenuDropdownMain = (item: MegaMenuDropdownMainProps) => {
    return (
        <div className="">
            <h4 className={tw.mainDropdownTitle()}>{item.title}</h4>
            <ul className={tw.mainDropdownList()}>
                <li className={tw.mainDropdownItem()}>
                    <ButtonSmart to={item.to}>{item.label}</ButtonSmart>
                </li>
            </ul>
        </div>
    );
};
