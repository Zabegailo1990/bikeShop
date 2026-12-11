import { styles } from './banner-slider.styles.ts';
import { Swiper, SwiperSlide } from 'swiper/react';
import { configSlider } from '../config/config.ts';
import { Banner } from '../../../entities/banner/index.ts';
import { BannerItems } from '../model/bannerItems.ts';

export const BannerSlider = () => {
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
