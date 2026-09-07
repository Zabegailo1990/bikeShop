import type React from 'react';
import { styles } from './button.styles';
import type { VariantProps } from 'tailwind-variants';

type ButtonStylesProps = VariantProps<typeof styles>;

export interface ButtonProps extends ButtonStylesProps {
    className?: string;
    children?: React.ReactNode;
    to?: string;
    disabled?: boolean;
}
