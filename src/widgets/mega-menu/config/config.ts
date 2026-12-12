import type { MainNavItem } from '../model/types';
import { v4 as uuidv4 } from 'uuid';

export const MAIN_NAVIGATION: MainNavItem[] = [
    {
        id: uuidv4(),
        label: 'DEMOS',
        columns: [
            {
                id: uuidv4(),
                groups: [
                    {
                        id: uuidv4(),
                        title: 'BEST SELLERS',
                        items: [
                            { id: uuidv4(), label: 'Inception', to: '/products/inception' },
                            { id: uuidv4(), label: 'The Hobbit', to: '/products/the-hobbit' },
                            { id: uuidv4(), label: 'The Empire Strikes Back', to: '/products/empire-strikes-back' },
                            { id: uuidv4(), label: 'The Dark Knight', to: '/products/the-dark-knight' },
                            { id: uuidv4(), label: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                            { id: uuidv4(), label: 'Jurassic Park', to: '/products/jurassic-park' },
                            {
                                id: uuidv4(),
                                label: 'X-Men: First Class',
                                to: '/products/x-men-first-class',
                                badge: { text: 'sale', variant: 'sale' },
                            },
                        ],
                    },
                    {
                        id: uuidv4(),
                        title: 'FICTION',
                        items: [
                            { id: uuidv4(), label: 'The Departed', to: '/products/the-departed' },
                            { id: uuidv4(), label: 'The Wolf of Wall Street', to: '/products/wolf-of-wall-street' },
                            { id: uuidv4(), label: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                            { id: uuidv4(), label: 'Saving Private Ryan', to: '/products/saving-private-ryan' },
                            { id: uuidv4(), label: 'The Dark Knight', to: '/products/the-dark-knight' },
                            { id: uuidv4(), label: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                            { id: uuidv4(), label: 'Jurassic Park', to: '/products/jurassic-park' },
                        ],
                    },
                ],
            },
            {
                id: uuidv4(),
                groups: [
                    {
                        id: uuidv4(),
                        title: 'SCIFI/FANTASY',
                        items: [
                            { id: uuidv4(), label: 'The Departed', to: '/products/the-departed' },
                            {
                                id: uuidv4(),
                                label: 'The Wolf of Wall Street',
                                to: '/products/wolf-of-wall-street',
                                badge: { text: 'new', variant: 'new' },
                            },
                            { id: uuidv4(), label: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                            { id: uuidv4(), label: 'Saving Private Ryan', to: '/products/saving-private-ryan' },
                        ],
                    },
                    {
                        id: uuidv4(),
                        title: "EDITOR'S PICKS",
                        items: [
                            { id: uuidv4(), label: 'Inception', to: '/products/inception' },
                            { id: uuidv4(), label: 'The Hobbit', to: '/products/the-hobbit' },
                            { id: uuidv4(), label: 'The Empire Strikes Back', to: '/products/empire-strikes-back' },
                            { id: uuidv4(), label: 'The Dark Knight', to: '/products/the-dark-knight' },
                            { id: uuidv4(), label: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                            { id: uuidv4(), label: 'Jurassic Park', to: '/products/jurassic-park' },
                            { id: uuidv4(), label: 'X-Men: First Class', to: '/products/x-men-first-class' },
                        ],
                    },
                ],
            },
            {
                id: uuidv4(),
                groups: [
                    {
                        id: uuidv4(),
                        title: 'DRAMA',
                        items: [
                            { id: uuidv4(), label: 'Inception', to: '/products/inception' },
                            { id: uuidv4(), label: 'The Hobbit', to: '/products/the-hobbit' },
                            { id: uuidv4(), label: 'The Empire Strikes Back', to: '/products/empire-strikes-back' },
                            { id: uuidv4(), label: 'The Dark Knight', to: '/products/the-dark-knight' },
                            { id: uuidv4(), label: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                            { id: uuidv4(), label: 'Jurassic Park', to: '/products/jurassic-park' },
                            { id: uuidv4(), label: 'X-Men: First Class', to: '/products/x-men-first-class' },
                        ],
                    },
                    {
                        id: uuidv4(),
                        title: 'TOP ARTISTS',
                        items: [
                            {
                                id: uuidv4(),
                                label: 'The Departed',
                                to: '/products/the-departed',
                                badge: { text: 'hot', variant: 'hot' },
                            },
                            { id: uuidv4(), label: 'The Wolf of Wall Street', to: '/products/wolf-of-wall-street' },
                            { id: uuidv4(), label: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                            { id: uuidv4(), label: 'Saving Private Ryan', to: '/products/saving-private-ryan' },
                            { id: uuidv4(), label: 'Inception', to: '/products/inception' },
                            { id: uuidv4(), label: 'The Hobbit', to: '/products/the-hobbit' },
                        ],
                    },
                ],
            },
        ],
    },
    {
        id: uuidv4(),
        label: 'FEATURES',
        to: '/features', // Без columns — рендерится как обычная ссылка без стрелочки
    },
    {
        id: uuidv4(),
        label: 'SHOP',
        columns: [
            // Колонки для раздела SHOP
        ],
    },
    {
        id: uuidv4(),
        label: 'PAGES',
        columns: [
            // Колонки для раздела PAGES
        ],
    },
    {
        id: uuidv4(),
        label: 'UI KIT',
        columns: [
            // Колонки для раздела UI KIT
        ],
    },
];
