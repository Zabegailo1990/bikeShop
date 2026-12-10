import { styles } from './mainLayout.styles';
import { useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PreHeader } from '@/widgets/pre-header';
import { Header } from '@/widgets/header';
import { AnimatePresence, motion } from 'framer-motion';
import { leftToRight } from '@/shared/lib/animations';
import { Menu } from '@/widgets/menu';
import { useClickOutside } from '@/shared/lib/hooks/useClickOutside';

export const MainLayout = () => {
    const tw = styles();
    const ref = useRef<HTMLDivElement>(null);
    const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
    const closeMenu = (): void => setIsOpenMenu(false);
    const openMenu = (): void => setIsOpenMenu(true);
    useClickOutside(ref, closeMenu);
    return (
        <div className="">
            <PreHeader />
            <Header onOpen={openMenu} />
            <AnimatePresence>
                {isOpenMenu && (
                    <motion.div
                        className={tw.menu()}
                        {...leftToRight}
                    >
                        <Menu
                            ref={ref}
                            onClose={closeMenu}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            <Outlet />
        </div>
    );
};
