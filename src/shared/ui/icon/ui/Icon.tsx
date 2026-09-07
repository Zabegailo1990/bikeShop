import { styles } from './icon.styles';
import type { IconProps } from '../model/icon.types';
import { icons } from '../model/icon.map';

export const Icon = ({ className, name, color }: IconProps) => {
    const tw = styles({ color });

    const Component = icons[name];

    if (!Component) return null;

    return <Component className={tw.base({ class: className })} />;
};
