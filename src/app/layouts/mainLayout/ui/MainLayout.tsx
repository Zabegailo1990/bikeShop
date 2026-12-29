import { styles } from './main-layout.styles';
import { useState, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import { PreHeader } from '@/widgets/pre-header';
import { Header } from '@/widgets/header';
import { Menu } from '@/widgets/menu';
import { useClickOutside } from '@/shared/lib/hooks/useClickOutside';
import { Overlay } from '@/shared/ui/overlay';
import { MotionBox } from '@/shared/ui/motion-box';
import { MenuBase } from '@/widgets/menu-base';
import { CartPopover } from '@/widgets/cart-popover/ui/CartPopover';

export const MainLayout = () => {
    const tw = styles();
    const [isOpenMenu, setIsOpenMenu] = useState<boolean>(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const closeMenu = (): void => setIsOpenMenu(false);
    const openMenu = (): void => setIsOpenMenu(true);
    useClickOutside(menuRef, closeMenu);

    return (
        <div className="">
            <Overlay />
            <PreHeader />
            <Header
                onOpen={openMenu}
                megaMenuSlot={<MenuBase />}
                cartPopoverSlot={<CartPopover />}
            />
            <MotionBox
                className={tw.menu()}
                isVisible={isOpenMenu}
                animation="leftToRight"
            >
                <Menu
                    ref={menuRef}
                    onClose={closeMenu}
                />
            </MotionBox>
            <Outlet />
        </div>
    );
};
