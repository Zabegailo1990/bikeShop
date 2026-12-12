import { styles } from './styles';

export const MenuOverlay = () => {
    const tw = styles();

    return <div className={tw.overlay()} />;
};
