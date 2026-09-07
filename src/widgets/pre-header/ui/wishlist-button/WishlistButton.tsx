import { styles } from './wishlistButton.styles';
import type { WishlistButtonProps } from './types';
import { Link } from 'react-router-dom';
import { Icon } from '@/shared/ui/icon';

export const WishlistButton = ({ className }: WishlistButtonProps) => {
    const tw = styles({ hasItems: true });
    return (
        <Link
            className={tw.base({ className })}
            to="/"
        >
            <Icon
                className={tw.icon()}
                name="heart"
            />
            <span className={tw.label()}>Wishlist</span>
        </Link>
    );
};
