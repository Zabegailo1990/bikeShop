import { megaListStyles } from './styles';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { Link } from 'react-router-dom';
import { MenuBaseBadge } from './MenuBaseBadge';
import { MEGA_LIST } from '../config/mega-list';

export const MenuBaseMegaList = () => {
    const tw = megaListStyles();

    return (
        <div className={tw.base()}>
            <div className={tw.inner()}>
                {MEGA_LIST.map((column) => (
                    <div
                        className={tw.column()}
                        key={column.id}
                    >
                        {column.group.map((group) => (
                            <div
                                className={tw.group()}
                                key={group.id}
                            >
                                <h4 className={tw.title()}>{group.title}</h4>
                                <ul className={tw.list()}>
                                    {group.children.map((item) => (
                                        <li
                                            className={tw.item()}
                                            key={item.id}
                                        >
                                            <NavigationMenu.Link
                                                render={
                                                    <Link
                                                        className={tw.button()}
                                                        to={item.to}
                                                    />
                                                }
                                            >
                                                {item.title}
                                            </NavigationMenu.Link>
                                            {item.badge && <MenuBaseBadge flag={item.badge} />}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};
