import { Input } from '@/shared/ui/input';
import { styles } from './styles';
import { Icon } from '@/shared/ui/icon';
import type { SearchProps } from '../../model/types';

export const MobileSearch = ({ className }: SearchProps) => {
    const tw = styles();
    return (
        <Input
            className={className}
            placeholder="Enter keywords..."
            elementSlot={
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
            }
        />
    );
};
