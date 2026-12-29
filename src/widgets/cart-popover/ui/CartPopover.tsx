import { PopoverBase } from '@shared/ui/popover-base';
import { CartPopoverTrigger } from './CartPopoverTrigger';
import { CartPopoverList } from './CartPopoverList';

export const CartPopover = () => {
    return (
        <PopoverBase
            trigger={<CartPopoverTrigger />}
            content={<CartPopoverList />}
        />
    );
};
