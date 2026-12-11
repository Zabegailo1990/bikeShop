export interface InputProps {
    value?: string;
    onValueChange?: (value: string) => void;
    type?: 'text' | 'number';
    placeholder?: string;
    className?: string;
}
