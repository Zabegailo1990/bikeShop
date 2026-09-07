import { styles } from './navigation.styles';
import { Link } from 'react-router-dom';
import type { NavigationProps } from './types';

export const Navigation = ({ className, items }: NavigationProps) => {
    const tw = styles();

    return (
        <nav className={tw.base({ class: className })}>
            <ul className={tw.list()}>
                {items.map(({ id, title, to }) => (
                    <li
                        className={tw.item()}
                        key={id}
                    >
                        <Link
                            className={tw.link()}
                            to={to}
                        >
                            {title}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
