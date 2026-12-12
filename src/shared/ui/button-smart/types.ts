import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import type { LinkProps } from 'react-router-dom';

interface AsRouterLink extends LinkProps {
    to: string;
    href?: never;
    type?: never;
}

interface AsExternalLink extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    to?: never;
    type?: never;
}

interface AsButton extends ButtonHTMLAttributes<HTMLButtonElement> {
    to?: never;
    href?: never;
    type?: 'button' | 'submit' | 'reset';
}

export type ButtonSmartProps = AsRouterLink | AsExternalLink | AsButton;
