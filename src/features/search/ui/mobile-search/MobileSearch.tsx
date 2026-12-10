import { Input } from '@/shared/ui/input';
import { styles } from './search-mobile.styles';
import type { SearchProps } from '../../model/search.types';
import { Icon } from '@/shared/ui/icon';
import { useRef, useState } from 'react';
import { useClickOutside } from '@/shared/lib/hooks/useClickOutside';

export const MobileSearch = ({ className }: SearchProps) => {
    const [isActive, setIsActive] = useState(false);
    const tw = styles({ isActive });
    const ref = useRef<HTMLDivElement>(null);
    useClickOutside(ref, () => setIsActive(false));

    return (
        <div
            className={tw.base({ className })}
            onClick={() => setIsActive(true)}
            ref={ref}
        >
            <Input
                className={tw.input()}
                placeholder="Enter keywords..."
            />
            <button
                className={tw.button()}
                type="button"
            >
                <Icon
                    className={tw.icon()}
                    name="search"
                    color="light"
                />
            </button>
        </div>
    );
};
