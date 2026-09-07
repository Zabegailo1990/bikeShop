import { styles } from './menu.styles';

export const MenuOverlay = () => {
    const tw = styles();

    return <div className={tw.overlay()} />;
};
