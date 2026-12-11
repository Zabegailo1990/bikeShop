import { styles } from './icon.styles';
import type { VariantProps } from 'tailwind-variants';
import { icons } from './config';

type IconStylesProps = VariantProps<typeof styles>;

export type IconNames = keyof typeof icons;

export type IconProps = {
    className?: string;
    name: IconNames;
    color?: IconStylesProps['color'];
};
