import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import type { LinkProps } from 'react-router-dom';

export interface ButtonSmartProps {
    children?: React.ReactNode;
    className?: string;
    to?: string;
    href?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    onClick?: React.MouseEventHandler<HTMLElement>;
    target?: AnchorHTMLAttributes<HTMLAnchorElement>['target'];
    rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel'];
    replace?: LinkProps['replace'];
    state?: LinkProps['state'];
    'aria-label'?: string;
    'aria-expanded'?: boolean;
}
