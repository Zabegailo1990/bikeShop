import { useEffect } from 'react';

export const useLockBodyScroll = (isLocked: boolean) => {
    useEffect(() => {
        if (!isLocked) return;

        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = `${scrollbarWidth}px`;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.paddingRight = '';
            document.body.style.overflow = '';
        };
    }, [isLocked]);
};
