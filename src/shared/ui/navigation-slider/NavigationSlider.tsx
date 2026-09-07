import type { NavigationSliderProps } from './types';

export const NavigationSlider = ({ nextSlide, prevSlide }: NavigationSliderProps) => {
    return (
        <div className="">
            <button onClick={prevSlide}>Prev</button>
            <button onClick={nextSlide}>Next</button>
        </div>
    );
};
