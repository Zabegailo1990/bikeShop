import { styles } from './styles';
import { ButtonSmart } from '@/shared/ui/button-smart';
import type { MegaMenuDropdownMainProps } from '../model/types';

const tw = styles();

export const MegaMenuDropdownMain = ({ columns }: MegaMenuDropdownMainProps) => {
    return (
        <div className={tw.mainDropdown()}>
            <div className={tw.mainDropdownInner()}>
                {columns.map((column) => (
                    <div
                        className={tw.mainDropdownColumn()}
                        key={column.id}
                    >
                        {column.group.map((group) => (
                            <div
                                className={tw.mainDropdownGroup()}
                                key={group.id}
                            >
                                <h4 className={tw.mainDropdownTitle()}>{group.title}</h4>
                                <ul className={tw.mainDropdownList()}>
                                    {group.items.map((item) => (
                                        <li
                                            className={tw.mainDropdownItem()}
                                            key={item.id}
                                        >
                                            <ButtonSmart className={tw.mainDropdownButton()} to={item.to}>{item.label}</ButtonSmart>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};
