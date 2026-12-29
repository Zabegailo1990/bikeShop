import { styles } from './cartPopoverList.styles';
import { CartItem } from '@/entities/cart';
import { ProductData } from '@/entities/product';

export const CartPopoverList = () => {
    const tw = styles();

    return (
        <div className={tw.base()}>
            <ul className={tw.list()}>
                {ProductData.map((item) => (
                    <li className={tw.item()}>
                        <CartItem
                            url={item.imageUrl}
                            name={item.title}
                            price={item.price}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
};
