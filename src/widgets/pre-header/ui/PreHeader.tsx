import { styles } from './preHeader.styles';
import { Container } from '@/shared/ui/container';
import { SocialLinks } from '@/shared/ui/social-links';
import { Select } from '@/shared/ui/select';
import { Navigation } from '@/widgets/pre-header/ui/navigation';
import { NAVIGATION_ITEMS } from '../model/config';
import { SELECT_LANGUAGES } from '@/shared/config/selectLanguages';
import { WishlistButton } from './wishlist-button/WishlistButton';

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
                        <Select options={SELECT_LANGUAGES} />
                        <WishlistButton />
                    </div>
                    <SocialLinks />
                </div>
            </Container>
        </div>
    );
};
