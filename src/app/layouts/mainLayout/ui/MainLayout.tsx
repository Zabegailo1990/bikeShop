import { styles } from './mainLayout.styles';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { PreHeader } from '@/widgets/pre-header';
import { Header } from '@/widgets/header';
import { AnimatePresence, motion } from 'framer-motion';
import { leftToRight } from '@/shared/lib/animations';
import { Menu } from '@/widgets/menu';

export const MainLayout = () => {
    const tw = styles();
    const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
    const closeMenu = (): void => setIsOpenMenu(false);
    const openMenu = (): void => setIsOpenMenu(true);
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
                        <Menu onClose={closeMenu} />
                    </motion.div>
                )}
            </AnimatePresence>
            <Outlet />
        </div>
    );
};
