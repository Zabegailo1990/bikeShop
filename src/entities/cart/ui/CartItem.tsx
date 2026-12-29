import type { CartItemProps } from '../model/types';
import { styles } from './cartItem.styles';

export const CartItem = ({ url, name, price }: CartItemProps) => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <img
                className={tw.img()}
                src={url}
                alt=""
            />
            <div className={tw.col()}>
                <h4 className={tw.title()}>{name}</h4>
                <p className={tw.description()}>${price}</p>
            </div>
        </div>
    );
};
