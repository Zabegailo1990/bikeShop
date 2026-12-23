import { v4 as uuid } from 'uuid';

export const MENU_BASE_ITEMS = [
    {
        id: uuid(),
        title: 'demos',
        to: '/',
    },
    {
        id: uuid(),
        title: 'features',
        to: '/',
    },
    {
        id: uuid(),
        title: 'shop',
        children: [
            {
                id: uuid(),
                title: 'Inception',
                children: [
                    { id: uuid(), title: 'Inception_1', to: '#' },
                    { id: uuid(), title: 'Inception_2', to: '#' },
                    { id: uuid(), title: 'Inception_3', to: '#' },
                ],
            },
            {
                id: uuid(),
                title: 'The Hobbit',
                to: '#',
            },
            {
                id: uuid(),
                title: 'The Empire Strikes Back',
                children: [
                    { id: uuid(), title: 'The Empire Strikes Back_1', to: '#' },
                    { id: uuid(), title: 'The Empire Strikes Back_2', to: '#' },
                    { id: uuid(), title: 'The Empire Strikes Back_3', to: '#' },
                ],
            },
            {
                id: uuid(),
                title: 'The Dark Knight',
                to: '#',
            },
            {
                id: uuid(),
                title: 'The Terminator 2: ',
                children: [
                    { id: uuid(), title: 'Judgment Day_1', to: '#' },
                    { id: uuid(), title: 'Judgment Day_2', to: '#' },
                    {
                        id: uuid(),
                        title: 'Judgment Day_3',
                        children: [
                            { id: uuid(), title: 'Judgment Day_1', to: '#' },
                            { id: uuid(), title: 'Judgment Day_2', to: '#' },
                            { id: uuid(), title: 'Judgment Day_3', to: '#' },
                        ],
                    },
                ],
            },
            {
                id: uuid(),
                title: 'Jurassic Park',
                children: [
                    { id: uuid(), title: 'Jurassic Park_1', to: '#' },
                    { id: uuid(), title: 'Jurassic Park_2', to: '#' },
                    { id: uuid(), title: 'Jurassic Park_3', to: '#' },
                ],
            },
            {
                id: uuid(),
                title: 'X-Men: First Class',
                children: [
                    { id: uuid(), title: 'X-Men_1', to: '#' },
                    { id: uuid(), title: 'X-Men_2', to: '#' },
                    { id: uuid(), title: 'X-Men_3', to: '#' },
                ],
            },
        ],
    },
    {
        id: uuid(),
        title: 'pages',
        children: [
            { id: uuid(), title: 'About', to: '/About' },
            { id: uuid(), title: 'Our Stores', to: '/Our stores' },
            { id: uuid(), title: 'Blog', to: '/Blog' },
            { id: uuid(), title: 'Contact', to: '/Contact' },
            { id: uuid(), title: 'FAQ', to: '/Faq' },
        ],
    },
    {
        id: uuid(),
        title: 'ui kit',
        to: '/',
    },
];
