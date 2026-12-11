import type { SwiperProps } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

export const configSlider: SwiperProps = {
    modules: [Autoplay],
    slidesPerView: 1,
    spaceBetween: 10,
    autoplay: {
        delay: 3000,
    },
};
