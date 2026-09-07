import { useCallback, useRef, useState } from 'react';
import type { Swiper as SwiperClass } from 'swiper';

export function useSlider() {
    const swiperRef = useRef<SwiperClass | null>(null);

    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);
    const [progress, setProgress] = useState(0);

    const updateState = useCallback((instance: SwiperClass) => {
        swiperRef.current = instance;

        setIsBeginning(instance.isBeginning);
        setIsEnd(instance.isEnd);
        setProgress(instance.progress);
    }, []);

    const slideNext = useCallback(() => {
        swiperRef.current?.slideNext();
    }, []);

    const slidePrev = useCallback(() => {
        swiperRef.current?.slidePrev();
    }, []);

    return {
        isBeginning,
        isEnd,
        progress,
        updateState,
        slideNext,
        slidePrev,
    };
}
