import type { ContainerProps } from '../model/container.types';
import { styles } from './container.styles';

export const Container = ({ children }: ContainerProps) => {
    const tw = styles();

    return <div className={tw.base()}>{children}</div>;
};
