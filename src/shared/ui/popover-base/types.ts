import type { ReactNode } from 'react';

export interface PopoverBaseProps {
    trigger: string | ReactNode;
    ariaLabel?: string;
    title?: string;
    description?: string;
    content?: ReactNode;
}
