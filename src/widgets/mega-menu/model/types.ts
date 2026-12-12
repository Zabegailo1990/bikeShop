export type BadgeVariant = 'new' | 'sale' | 'hot';

export interface MegaMenuBadge {
    text: string;
    variant: BadgeVariant;
}

export interface MegaMenuLink {
    id: string;
    label: string;
    to: string;
    badge?: MegaMenuBadge;
}

export interface MegaMenuGroup {
    id: string;
    title: string;
    items: MegaMenuLink[];
}

export interface MegaMenuColumn {
    id: string;
    groups: MegaMenuGroup[];
}

// Промо-товар справа (или его ID, если тянете из стора/API)
export interface MegaMenuPromoProduct {
    id: string;
    category: string;
    title: string;
    price: number;
    oldPrice?: number;
    discountPercent?: number;
    rating: number;
    inStock: boolean;
    badges?: Array<'top' | 'sale'>;
    to: string;
}

export interface MainNavItem {
    id: string;
    label: string;
    to?: string; // Если указан to и нет columns — рендерим обычную ссылку (FEATURES)
    columns?: MegaMenuColumn[];
    promoProduct?: MegaMenuPromoProduct;
}
