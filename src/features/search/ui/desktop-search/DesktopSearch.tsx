import { Icon } from '@/shared/ui/icon';
import { styles } from './search-desktop.styles';
import { Input } from '@/shared/ui/input/';
import { useState, useRef } from 'react';
import { useClickOutside } from '@/shared/lib/hooks/useClickOutside';

export const DesktopSearch = () => {
    const [isActive, setIsActive] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const tw = styles();
    useClickOutside(ref, () => setIsActive(false));

    return (
        <div
            className={tw.base()}
            ref={ref}
        >
            <Input className={tw.input()} />
            <button
                className={tw.button()}
                type="button"
                onClick={() => setIsActive(!isActive)}
            >
                <Icon name="search" />
            </button>
        </div>
    );
};
