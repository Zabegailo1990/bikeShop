import { type RefObject, useEffect } from 'react';

interface Params<T extends HTMLElement> {
    ref: RefObject<T | null>;
    handler: (event: MouseEvent | TouchEvent) => void;
}

export const useClickOutside = <T extends HTMLElement>({ ref, handler }: Params<T>) => {
    useEffect(() => {
        const listener = (event: MouseEvent | TouchEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                handler(event);
            }
        };

        document.addEventListener('mousedown', listener);
        document.addEventListener('touchstart', listener);

        return () => {
            document.removeEventListener('mousedown', listener);
            document.removeEventListener('touchstart', listener);
        };
    }, [handler]);
};
