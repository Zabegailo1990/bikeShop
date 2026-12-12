import { Link } from 'react-router-dom';
import type { ButtonSmartProps } from './types';

export const ButtonSmart = ({ children, className, ...props }: ButtonSmartProps) => {
    if ('to' in props && props.to !== undefined) {
        return (
            <Link
                className={className}
                {...props}
            >
                {children}
            </Link>
        );
    }

    if ('href' in props && props.href !== undefined) {
        return (
            <a
                className={className}
                target="_blank"
                rel="noopener noreferrer"
                {...props}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type="button"
            className={className}
            {...props}
        >
            {children}
        </button>
    );
};
