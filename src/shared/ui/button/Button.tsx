import { styles } from './button.styles';
import { Link } from 'react-router-dom';
import type { ButtonProps } from './button.types';

export const Button = ({ to, children, theme, disabled, className, size }: ButtonProps) => {
    const tw = styles({ theme, disabled, size });

    if (to) {
        return (
            <Link
                to={to}
                className={tw.base({ className })}
            >
                {children}
            </Link>
        );
    }

    return (
        <button
            className={tw.base({ className })}
            disabled={disabled}
            type="button"
        >
            {children}
        </button>
    );
};
