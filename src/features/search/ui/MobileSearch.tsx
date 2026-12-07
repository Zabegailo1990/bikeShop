import { Input } from '@/shared/ui/input';
import { styles } from './search-mobile.styles';
import { Icon } from '@/shared/ui/icon';
import type { SearchProps } from '../model/types';

export const MobileSearch = ({ className }: SearchProps) => {
    const tw = styles();
    return (
        <div className={tw.base()}>
            <Input
                className={className}
                placeholder="Enter keywords..."
            />
        </div>
    );
};
