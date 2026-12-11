export interface BannerItem {
    id: string;
    title: string;
    text?: string;
    src: string;
}

export interface BannerProps extends BannerItem {
    className?: string;
}
