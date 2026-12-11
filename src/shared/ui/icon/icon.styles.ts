import { tv } from 'tailwind-variants';

export const styles = tv({
    slots: {
        base: 'transition-fill h-[32px] w-[32px] duration-300',
    },

    variants: {
        color: {
            dark: {
                base: 'fill-[#282828]',
            },
            gray: {
                base: 'fill-[#434343]',
            },
            light: {
                base: ' fill-[#575656]',
            },
            red: {
                base: 'fill-[#e32e2e]',
            },
            yellow: {
                base: 'fill-[#ffc600]',
            },
            green: {
                base: 'fill-[#79b816]',
            },
        },
    },
});
