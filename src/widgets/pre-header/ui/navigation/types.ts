export interface NavigationItem {
    id: string;
    title: string;
    to: string;
}

export interface NavigationProps {
    className?: string;
    items: NavigationItem[]
}
