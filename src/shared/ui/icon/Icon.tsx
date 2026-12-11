import { styles } from './icon.styles';
import type { IconProps } from './types';
import { icons } from './config';

export const Icon = ({ className, name, color }: IconProps) => {
    const tw = styles({ color });

    const Component = icons[name];

    if (!Component) return null;

    return <Component className={tw.base({ className })} />;
};
