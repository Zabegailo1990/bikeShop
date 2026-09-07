import { styles } from './select.styles';
import type { SelectOptionProps } from './select.types';
import { Icon } from '@/shared/ui/icon';

export const SelectOption = ({ option, highlightedIndex, index, onValueOption }: SelectOptionProps) => {
    const iconName = option?.iconName;
    const hasIcon = !!iconName;

    const isCurrentOption = highlightedIndex === index;
    const tw = styles({ hasIcon, isCurrentOption });

    return (
        <li
            className={tw.option()}
            onClick={() => onValueOption(option)}
            role="option"
            id={`select-option-${index}`}
            aria-selected={highlightedIndex === index}
        >
            {iconName && (
                <Icon
                    className={tw.icon({ class: option.iconSize })}
                    name={iconName}
                />
            )}
            <span className={tw.value()}>{option?.title}</span>
        </li>
    );
};
