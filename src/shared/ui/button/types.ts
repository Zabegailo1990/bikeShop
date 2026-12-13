import type { ButtonSmartProps } from '@/shared/ui/button-smart/types';
import { styles } from './styles';
import type { VariantProps } from 'tailwind-variants';

type ButtonStylesProps = VariantProps<typeof styles>;

export interface ButtonProps extends Omit<ButtonSmartProps, 'target' | 'rel' | 'href'>, ButtonStylesProps {}
