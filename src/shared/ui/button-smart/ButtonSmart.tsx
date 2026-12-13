import { Link } from 'react-router-dom';
import type { ButtonSmartProps } from './types';

export const ButtonSmart = ({
    //prettier-ignore
    to,
    href,
    children,
    className,
    type = 'button',
    disabled,
    onClick,
    target = '_blank',
    rel = 'noopener noreferrer',
    replace,
    state,
    ...ariaProps
}: ButtonSmartProps) => {
    if (to && !disabled) {
        return (
            <Link
                to={to}
                replace={replace}
                state={state}
                className={className}
                onClick={onClick}
                {...ariaProps}
            >
                {children}
            </Link>
        );
    }

    if (href && !disabled) {
        return (
            <a
                href={href}
                target={target}
                rel={rel}
                className={className}
                onClick={onClick}
                {...ariaProps}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            className={className}
            onClick={onClick}
            {...ariaProps}
        >
            {children}
        </button>
    );
};
