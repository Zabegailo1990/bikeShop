import { styles } from './styles';
import { Container } from '@/shared/ui/container';
import { SocialLinks } from '@/shared/ui/social-links';
import { Navigation } from './navigation/Navigation.tsx';
import { NAVIGATION_ITEMS } from './navigation/config';
import { WishlistButton } from './wishlist-button/WishlistButton';
import { SelectLang } from '@/features/select-lang';

export const PreHeader = () => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <Container>
                <div className={tw.inner()}>
                    <div className={tw.rowLeft()}>
                        <span className={tw.text()}>The best e-commerce ui kit</span>
                        <Navigation items={NAVIGATION_ITEMS} />
                    </div>
                    <div className={tw.rowRight()}>
                        <SelectLang />
                        <WishlistButton />
                    </div>
                    <SocialLinks />
                </div>
            </Container>
        </div>
    );
};
