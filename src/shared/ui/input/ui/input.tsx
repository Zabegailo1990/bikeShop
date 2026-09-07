import type { InputProps } from '../model/input.types';
import { styles } from './input.styles';

export const Input = ({ value, onValueChange, placeholder, className, elementSlot }: InputProps) => {
    const hasSlot: boolean = Boolean(elementSlot);
    const tw = styles({ theme: 'gray', hasSlot });

    return (
        <div className={tw.input({ className })}>
            <input
                className={tw.field()}
                type="text"
                value={value}
                onChange={(e) => onValueChange?.(e.target.value)}
                placeholder={placeholder}
            />
            {elementSlot}
        </div>
    );
};
