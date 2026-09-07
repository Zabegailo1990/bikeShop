import { styles } from './styles';
import { PromoSlider } from '@/widgets/promo-slider';

export const Home = () => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <PromoSlider />
        </div>
    );
};
