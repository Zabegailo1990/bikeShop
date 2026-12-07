import type { InputProps } from '../model/input.types';
import { styles } from './input.styles';

export const Input = ({ value, onValueChange, placeholder, className }: InputProps) => {
    const tw = styles();

    return (
        <input
            className={tw.input({ className })}
            type="text"
            value={value}
            onChange={(e) => onValueChange?.(e.target.value)}
            placeholder={placeholder}
        />
    );
};
