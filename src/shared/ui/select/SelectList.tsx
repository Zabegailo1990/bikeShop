import { styles } from './styles';
import type { SelectListProps } from './types';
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
