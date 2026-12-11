import { createEffect, createEvent, createStore, sample } from 'effector';

//Логика появления оверлея
export type OverlayTarget = 'menu' | 'search' | 'cart' | null;

export const openOverlay = createEvent<Exclude<OverlayTarget, null>>();
export const closeOverlay = createEvent();

export const $activeOverlay = createStore<OverlayTarget>(null)
    .on(openOverlay, (_, target) => target)
    .reset(closeOverlay);

export const $isOverlayOpen = $activeOverlay.map((target) => target !== null);

//Добавить hidden для блокировки скролла при открытом оверлее
const toggleBodyScrollFx = createEffect((isLocked: boolean) => {
    if (isLocked) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

sample({
    clock: $isOverlayOpen,
    target: toggleBodyScrollFx,
});
