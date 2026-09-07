import { styles } from '../ui/input.styles';
import type { VariantProps } from 'tailwind-variants';

type InputStylesProps = VariantProps<typeof styles>;

export interface InputProps extends InputStylesProps {
    value?: string;
    onValueChange?: (value: string) => void;
    type?: 'text' | 'number';
    placeholder?: string;
    className?: string;
    elementSlot?: React.ReactNode | boolean;
}
