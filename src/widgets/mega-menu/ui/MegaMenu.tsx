import { styles } from './styles';
import { useState } from 'react';
import { ButtonSmart } from '@/shared/ui/button-smart';
import { Icon } from '@/shared/ui/icon';
import { MAIN_NAVIGATION } from '../config/items';
import { MegaMenuDropdownMain } from './MegaMenuDropdownMain';
import { MegaMenuDropdownSimple } from './MegaMenuDropdownSimple';
import { MotionBox } from '@/shared/ui/motion-box';

export const MegaMenu = () => {
    const [activeId, setActiveId] = useState<string>('');
    const tw = styles();
    return (
        <ul className={tw.base()}>
            {MAIN_NAVIGATION.map((item) => (
                <li
                    key={item.id}
                    className={tw.item()}
                    onMouseEnter={() => setActiveId(item.id)}
                    onMouseLeave={() => setActiveId('')}
                >
                    <ButtonSmart
                        className={tw.button()}
                        type="button"
                    >
                        {item.label}
                    </ButtonSmart>
                    {item?.columns && item?.columns.length > 0 && (
                        <Icon
                            className={tw.icon()}
                            name="arrow-down"
                        />
                    )}
                    {item.label === 'demos' && item.columns && (
                        <MotionBox
                            className={tw.mainDropdownMotion()}
                            isVisible={item.id === activeId}
                            animation="fade"
                        >
                            <MegaMenuDropdownMain columns={item.columns} />
                        </MotionBox>
                    )}
                    {item.label !== 'demos' && item?.columns && (
                        <MotionBox isVisible={item.id === activeId}>
                            <MegaMenuDropdownSimple />
                        </MotionBox>
                    )}
                </li>
            ))}
        </ul>
    );
};
