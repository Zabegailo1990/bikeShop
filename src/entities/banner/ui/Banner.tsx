import { styles } from './banner.styles';
import type { BannerProps } from '../model/banner.types';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

export const Banner = ({ item }: { item: BannerProps }) => {
    const tw = styles();

    return (
        <div className={tw.base(item.className)}>
            <img
                className={tw.img()}
                src={item.src}
            />
            <div className={tw.inner()}>
                <div className={tw.col()}>
                    <h2 className={tw.title()}>{item.title}</h2>
                    <p className={tw.text()}>{item.text}</p>
                </div>
                <Button
                    className={tw.button()}
                    to="/"
                    theme="primary"
                    size="md"
                >
                    <span>read more</span>
                    <Icon
                        className={tw.icon()}
                        name="arrow-right"
                    />
                </Button>
            </div>
        </div>
    );
};
