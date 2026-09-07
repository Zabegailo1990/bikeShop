import { v4 as uuidv4 } from 'uuid';

export const MENU_ITEMS = [
    {
        id: uuidv4(),
        title: 'log in',
        to: '/',
    },
    {
        id: uuidv4(),
        title: 'wishlist',
        to: '/',
    },
    {
        id: uuidv4(),
        title: 'categories',
        children: [
            {
                id: uuidv4(),
                title: 'wishlist_1',
                children: [
                    {
                        id: uuidv4(),
                        title: 'wishlist_10',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_20',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_30',
                        to: '/',
                    },
                ],
            },
            {
                id: uuidv4(),
                title: 'wishlist_2',
                to: '/',
            },
            {
                id: uuidv4(),
                title: 'wishlist_3',
                children: [
                    {
                        id: uuidv4(),
                        title: 'wishlist_1',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_2',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_3',
                        to: '/',
                    },
                ],
            },
        ],
    },
    {
        id: uuidv4(),
        title: 'about',
        to: '/',
    },
    {
        id: uuidv4(),
        title: 'our stores',
        to: '/',
    },
    {
        id: uuidv4(),
        title: 'blog',
        children: [
            {
                id: uuidv4(),
                title: 'wishlist_1',
                children: [
                    {
                        id: uuidv4(),
                        title: 'wishlist_10',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_20',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_30',
                        to: '/',
                    },
                ],
            },
            {
                id: uuidv4(),
                title: 'wishlist_2',
                to: '/',
            },
            {
                id: uuidv4(),
                title: 'wishlist_3',
                children: [
                    {
                        id: uuidv4(),
                        title: 'wishlist_1',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_2',
                        to: '/',
                    },
                    {
                        id: uuidv4(),
                        title: 'wishlist_3',
                        to: '/',
                    },
                ],
            },
        ],
    },
    {
        id: uuidv4(),
        title: 'contact',
        to: '/',
    },
    {
        id: uuidv4(),
        title: 'faq',
        to: '/',
    },
];
