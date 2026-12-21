import type { IconNames } from '../icon';
import type { styles } from './styles';
import type { VariantProps } from 'tailwind-variants';

type SelectStylesProps = VariantProps<typeof styles>;
type SelectStylesSlots = keyof typeof styles.slots;
type SelectClassNames = Partial<Record<SelectStylesSlots, string>>;

export interface SelectOption {
    label: string;
    value: string;
    icon?: IconNames;
}

export interface SelectProps {
    options: SelectOption[];
    unstyled?: SelectStylesProps['unstyled'];
    valueDefault?: string;
    classNames?: SelectClassNames;
    placeholder?: string;
}
