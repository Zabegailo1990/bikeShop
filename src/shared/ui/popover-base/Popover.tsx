import { Popover } from '@base-ui/react/popover';
import type { PopoverBaseProps } from './types';
import { styles } from './popoverBase.styles';

export const PopoverBaseTitle = Popover.Title;
export const PopoverBaseDescription = Popover.Description;

export const PopoverBase = ({ trigger, ariaLabel, content }: PopoverBaseProps) => {
    const tw = styles();

    return (
        <Popover.Root>
            <Popover.Trigger
                className={tw.trigger()}
                aria-label={ariaLabel}
            >
                {trigger}
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Positioner sideOffset={10}>
                    <Popover.Popup className={tw.popup()}>
                        <Popover.Arrow className={tw.arrow()} />
                        {content}
                    </Popover.Popup>
                </Popover.Positioner>
            </Popover.Portal>
        </Popover.Root>
    );
};
