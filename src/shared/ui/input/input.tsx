import type { InputProps } from './types';

export const Input = ({ value, onValueChange, placeholder, className }: InputProps) => {
    return (
        <input
            className={className}
            type="text"
            value={value}
            onChange={(e) => onValueChange?.(e.target.value)}
            placeholder={placeholder}
        />
    );
};
