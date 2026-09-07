import { styles } from './logo.styles';
import type { LogoProps } from '../model/logo.types';
import { Link } from 'react-router-dom';

export const Logo = ({ className }: LogoProps) => {
    const tw = styles();

    return (
        <Link
            className={tw.base({ class: className })}
            to="/"
        >
            <div className={tw.title()}>shopping</div>
            <div className={tw.decor()}>
                <span className={tw.label()}>ui kit</span>
            </div>
        </Link>
    );
};
