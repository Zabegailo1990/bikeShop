import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { fade } from '../../lib/animations/fade';
import { styles } from './select.styles';
import { SelectTrigger } from './SelectTrigger';
import { SelectList } from './SelectList';
import type { SelectProps } from './select.types';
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
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            {...fade}
                            className={tw.wrapperList()}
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
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body,
            )}
        </div>
    );
};
