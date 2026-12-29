import { Icon } from '@/shared/ui/icon';
import { styles } from './cartPopoverTrigger.styles';

export const CartPopoverTrigger = () => {
    const tw = styles();
    return (
        <div className={tw.base()}>
            <div className={tw.row()}>
                <Icon
                    className={tw.icon()}
                    name="shopping-bag"
                />
                <h3 className={tw.title()}>cart</h3>
            </div>
            <span className={tw.sepotator()}>/</span>
            <div className={tw.total()}>0.00$</div>
        </div>
    );
};
