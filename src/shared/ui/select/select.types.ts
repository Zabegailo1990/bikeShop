import type { IconNames } from '@/shared/ui/icon';
import type { KeyboardEvent } from 'react';

export interface Option {
    value: string;
    title: string;
    iconName?: IconNames;
    iconSize?: string;
}

export interface SelectProps {
    className?: string;
    options: readonly Option[];
}

export interface SelectTriggerProps {
    option: Option | null;
    isOpen: boolean;
    handleKeyDown: (e: KeyboardEvent<HTMLButtonElement>) => void;
    onClick?: () => void;
}

export interface SelectListProps {
    options: readonly Option[];
    highlightedIndex: number;
    selected: Option | null;
    coords: {
        top: number;
        left: number;
    };
    onValueOption: (option: Option) => void;
}

export interface SelectOptionProps {
    option: Option;
    highlightedIndex: number;
    index: number;
    onValueOption: (option: Option) => void;
}

export interface UseSelect {
    options: readonly Option[];
}
