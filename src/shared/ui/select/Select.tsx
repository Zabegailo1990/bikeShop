import { createPortal } from 'react-dom';
import { MotionBox } from '@/shared/ui/motion-box';
import { styles } from './styles';
import { SelectTrigger } from './SelectTrigger';
import { SelectList } from './SelectList';
import type { SelectProps } from './types';
import { useSelect } from './useSelect';

export const Select = ({ options, className }: SelectProps) => {
    const { ref, isOpen, selected, coords, highlightedIndex, toggle, selectOption, handleKeyDown } = useSelect({ options });

    const tw = styles();

    return (
        <div
            className={tw.base({ class: className })}
            ref={ref}
        >
            <SelectTrigger
                option={selected}
                handleKeyDown={handleKeyDown}
                onClick={toggle}
                isOpen={isOpen}
            />

            {createPortal(
                <MotionBox
                    className={tw.wrapperList()}
                    isVisible={isOpen}
                    animation="fade"
                    style={{
                        top: coords.top + 8,
                        left: coords.left,
                    }}
                >
                    <SelectList
                        highlightedIndex={highlightedIndex}
                        options={options}
                        onValueOption={selectOption}
                        coords={coords}
                        selected={selected}
                    />
                </MotionBox>,
                document.body
            )}
        </div>
    );
};
