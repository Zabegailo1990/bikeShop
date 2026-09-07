import { styles } from './select.styles';
import type { SelectTriggerProps } from './select.types';
import { Icon } from '@/shared/ui/icon';

export const SelectTrigger = ({ option, onClick, handleKeyDown, isOpen }: SelectTriggerProps) => {
    const iconName = option?.iconName;
    const hasIcon = !!iconName;
    const placeholder = option?.title ?? 'Select language';

    const tw = styles({ hasIcon, isOpen });

    return (
        <button
            className={tw.trigger()}
            onKeyDown={handleKeyDown}
            onClick={onClick}
            type="button"
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls="select-listbox"
        >
            {iconName && (
                <Icon
                    className={tw.icon({ class: option.iconSize })}
                    name={iconName}
                />
            )}
            <span className={tw.value()}>{placeholder}</span>
            <Icon
                className={tw.arrow()}
                name="arrow-down"
                color="light"
            />
        </button>
    );
};
