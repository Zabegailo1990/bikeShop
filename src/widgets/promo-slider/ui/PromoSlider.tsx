import { styles } from './styles';
import { Swiper, SwiperSlide } from 'swiper/react';
import { configSlider } from '../model/config';
import { Banner } from './banner/Banner';
import { BannerItems } from '../model/bannerItems';

export const PromoSlider = () => {
    const tw = styles();
    return (
        <div className={tw.base()}>
            <Swiper {...configSlider}>
                {BannerItems.map((item) => (
                    <SwiperSlide key={item.id}>
                        <Banner item={item} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
