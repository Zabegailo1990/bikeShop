import type { ContainerProps } from './container.types';
import { styles } from './container.styles';

export const Container = ({ children, className }: ContainerProps) => {
    const tw = styles();

    return <div className={tw.base({ className })}>{children}</div>;
};
