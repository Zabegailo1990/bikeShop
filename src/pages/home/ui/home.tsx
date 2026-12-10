import { styles } from './styles';
import { PromoSlider } from '@/widgets/promo-slider';
import { Container } from '@/shared/ui/container';

export const Home = () => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <Container>
                <PromoSlider />
            </Container>
        </div>
    );
};
