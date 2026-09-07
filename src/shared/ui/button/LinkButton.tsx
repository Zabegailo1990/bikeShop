import { styles } from './button.styles';
import { Link } from 'react-router-dom';
import type { ButtonProps } from './button.types';

export const LinkButton = ({ to, href, children, variant, disabled, className }: ButtonProps) => {
    const tw = styles({ variant, disabled });

    if (to) {
        return (
            <Link
                to={to}
                className={tw.base({ class: className })}
            >
                {children}
            </Link>
        );
    }

    if (href) {
        return (
            <a
                href={href}
                className={tw.base({ class: className })}
            >
                {children}
            </a>
        );
    }

    throw new Error('LinkButton requires "to" or "href"');
};
