import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Option } from './select.types';
import type { UseSelect } from './select.types';
import { useClickOutside } from '@/shared/lib/hooks/useClickOutside';

export const useSelect = ({ options }: UseSelect) => {
    const ref = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<Option | null>(null);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [coords, setCoords] = useState({
        top: 0,
        left: 0,
    });

    const open = (): void => {
        updatePosition();
        setIsOpen(true);
    };
    const close = (): void => {
        setIsOpen(false);
        setHighlightedIndex(-1);
    };

    const toggle = (): void => {
        isOpen ? close() : open();
    };

    const selectOption = (option: Option): void => {
        setSelected(option);
        close();
    };

    // Позиционирование списка относительно Select
    const updatePosition = useCallback(() => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        setCoords({
            top: rect.bottom + window.scrollY,
            left: rect.left + window.scrollX,
        });
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        window.addEventListener('resize', updatePosition);
        window.addEventListener('scroll', updatePosition);

        return () => {
            window.removeEventListener('resize', updatePosition);
            window.removeEventListener('scroll', updatePosition);
        };
    }, [isOpen, updatePosition]);

    // Клавиатурная навигация
    const handleKeyDown = (e: KeyboardEvent): void => {
        if (!isOpen && (e.key === 'Enter' || e.key === 'ArrowDown')) {
            e.preventDefault();
            open();
            setHighlightedIndex(0);
            return;
        }

        if (!isOpen) return;

        if (e.key === 'Escape') {
            e.preventDefault();
            close();
            return;
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightedIndex((prev) => (prev >= options.length - 1 ? 0 : prev + 1));
            return;
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightedIndex((prev) => (prev <= 0 ? options.length - 1 : prev - 1));
            return;
        }
        if (e.key === 'Enter' && highlightedIndex >= 0) {
            e.preventDefault();
            selectOption(options[highlightedIndex]);
            return;
        }
    };

    //useClickOutside
    useClickOutside({ ref, handler: close });

    return {
        ref,
        isOpen,
        selected,
        coords,
        highlightedIndex,
        open,
        close,
        toggle,
        selectOption,
        setSelected,
        handleKeyDown,
    };
};
