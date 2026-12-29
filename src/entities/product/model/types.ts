export interface ProductCardData {
    id: string;
    slug: string;
    title: string;
    category: string;
    imageUrl: string | null;
    badges?: Array<'top' | 'sale' | 'new'>;
    rating: number;
    price: number;
    oldPrice?: number | null;
    discountPercent?: number | null;
    inStock: boolean;
    isFavorite?: boolean;
}
