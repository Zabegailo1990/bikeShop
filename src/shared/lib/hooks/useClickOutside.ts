import { type RefObject, useEffect } from 'react';

interface Params<T extends HTMLElement> {
    ref: RefObject<T | null>;
    handler: (event: PointerEvent) => void;
}

export const useClickOutside = <T extends HTMLElement>({ ref, handler }: Params<T>) => {
    useEffect(() => {
        const listener = (event: PointerEvent) => {
            if (!ref.current || ref.current.contains(event.target as Node)) {
                return;
            }

            handler(event);
        };

        document.addEventListener('pointerdown', listener);

        return () => {
            document.removeEventListener('pointerdown', listener);
        };
    }, [handler]);
};
