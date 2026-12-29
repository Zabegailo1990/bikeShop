import { Icon } from '@/shared/ui/icon';

export const RemoveItem = () => {
    return (
        <button
            type="button"
            aria-label="Удалить товар из корзины"
        >
            <Icon name="close" />
        </button>
    );
};
