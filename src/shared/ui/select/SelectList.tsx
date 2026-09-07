import { styles } from './select.styles';
import type { SelectListProps } from './select.types';
import { SelectOption } from './SelectOption';

export const SelectList = ({ options, onValueOption, highlightedIndex }: SelectListProps) => {
    const tw = styles();

    return (
        <ul className={tw.list()}>
            {options.map((option, index) => (
                <SelectOption
                    key={index}
                    index={index}
                    highlightedIndex={highlightedIndex}
                    option={option}
                    onValueOption={onValueOption}
                />
            ))}
        </ul>
    );
};
