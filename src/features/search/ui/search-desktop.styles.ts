import { tv } from 'tailwind-variants';
import { styles as searchBaseStyles } from './search-base.styles';

export const styles = tv({
    extend: searchBaseStyles,
    slots: {
        base:`border-2 border-amber-950`,
        button: ``,
        input: ``,
    },
});