import type { ContainerProps } from './types';
import { styles } from './styles';

export const Container = ({ children, className }: ContainerProps) => {
    const tw = styles();

    return <div data-header-container className={tw.base({ className })}>{children}</div>;
};
