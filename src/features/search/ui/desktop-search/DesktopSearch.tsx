import { Icon } from '@/shared/ui/icon';
import { styles } from './style';
import { Input } from '@/shared/ui/input/';
import { useState } from 'react';

export const DesktopSearch = () => {
    const [isActive, setIsActive] = useState(false);
    const tw = styles({ isActive });

    return (
        <div className={tw.base()}>
            <button
                className={tw.button()}
                type="button"
                onClick={() => setIsActive(!isActive)}
            >
                <Icon name="search" />
            </button>
            <Input
                className={tw.search()}
                elementSlot={true}
            />
        </div>
    );
};
