import { type RefObject, useEffect, useRef } from 'react';

export const useClickOutside = <T extends HTMLElement>(
    ref: RefObject<T | null>,
    handler: (event: PointerEvent) => void,
) => {
    const handlerRef = useRef(handler);
    handlerRef.current = handler;

    useEffect(() => {
        const listener = (event: PointerEvent) => {
            const target = event.target;
            if (!ref.current || !(target instanceof Node) || ref.current.contains(target)) {
                return;
            }

            handlerRef.current(event);
        };

        document.addEventListener('pointerdown', listener);

        return () => {
            document.removeEventListener('pointerdown', listener);
        };
    }, [ref]);
};
