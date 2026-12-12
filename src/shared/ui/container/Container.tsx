import type { ContainerProps } from './types';
import { styles } from './styles';

export const Container = ({ children, className }: ContainerProps) => {
    const tw = styles();

    return <div className={tw.base({ className })}>{children}</div>;
};
