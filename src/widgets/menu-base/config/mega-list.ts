import { v4 as uuidv4 } from 'uuid';
import type { MegaMenuColumn } from '../model/types';

export const MEGA_LIST: MegaMenuColumn[] = [
    {
        id: uuidv4(),
        group: [
            {
                id: uuidv4(),
                title: 'city bicycle',
                children: [
                    { id: uuidv4(), title: 'Inception', to: '/products/inception' },
                    { id: uuidv4(), title: 'The Hobbit', to: '/products/the-hobbit' },
                    { id: uuidv4(), title: 'The Empire Strikes Back', to: '/products/empire-strikes-back' },
                    { id: uuidv4(), title: 'The Dark Knight', to: '/products/the-dark-knight' },
                    { id: uuidv4(), title: 'Terminator 2: Judgment Day', to: '/products/terminator-2', badge: 'hot' },
                    { id: uuidv4(), title: 'Jurassic Park', to: '/products/jurassic-park' },
                    { id: uuidv4(), title: 'X-Men: First Class', to: '/products/x-men-first-class' },
                ],
            },
            {
                id: uuidv4(),
                title: 'mountain bike',
                children: [
                    { id: uuidv4(), title: 'The Departed', to: '/products/the-departed' },
                    { id: uuidv4(), title: 'The Wolf of Wall Street', to: '/products/wolf-of-wall-street', badge: 'new' },
                    { id: uuidv4(), title: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                    { id: uuidv4(), title: 'Saving Private Ryan', to: '/products/saving-private-ryan' },
                    { id: uuidv4(), title: 'The Dark Knight', to: '/products/the-dark-knight' },
                    { id: uuidv4(), title: 'Terminator 2: Judgment Day', to: '/products/terminator-2', badge: 'sale' },
                    { id: uuidv4(), title: 'Jurassic Park', to: '/products/jurassic-park' },
                ],
            },
        ],
    },
    {
        id: uuidv4(),
        group: [
            {
                id: uuidv4(),
                title: 'downhill bike',
                children: [
                    { id: uuidv4(), title: 'The Departed', to: '/products/the-departed' },
                    { id: uuidv4(), title: 'The Wolf of Wall Street', to: '/products/wolf-of-wall-street' },
                    { id: uuidv4(), title: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                    { id: uuidv4(), title: 'Saving Private Ryan', to: '/products/saving-private-ryan', badge: 'sale' },
                ],
            },
            {
                id: uuidv4(),
                title: 'children bike',
                children: [
                    { id: uuidv4(), title: 'Inception', to: '/products/inception' },
                    { id: uuidv4(), title: 'The Hobbit', to: '/products/the-hobbit' },
                    { id: uuidv4(), title: 'The Empire Strikes Back', to: '/products/empire-strikes-back', badge: 'new' },
                    { id: uuidv4(), title: 'The Dark Knight', to: '/products/the-dark-knight' },
                    { id: uuidv4(), title: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                    { id: uuidv4(), title: 'Jurassic Park', to: '/products/jurassic-park' },
                    { id: uuidv4(), title: 'X-Men: First Class', to: '/products/x-men-first-class' },
                ],
            },
        ],
    },
    {
        id: uuidv4(),
        group: [
            {
                id: uuidv4(),
                title: 'highway bike',
                children: [
                    { id: uuidv4(), title: 'Inception', to: '/products/inception' },
                    { id: uuidv4(), title: 'The Hobbit', to: '/products/the-hobbit', badge: 'hot' },
                    { id: uuidv4(), title: 'The Empire Strikes Back', to: '/products/empire-strikes-back' },
                    { id: uuidv4(), title: 'The Dark Knight', to: '/products/the-dark-knight' },
                    { id: uuidv4(), title: 'Terminator 2: Judgment Day', to: '/products/terminator-2' },
                    { id: uuidv4(), title: 'Jurassic Park', to: '/products/jurassic-park' },
                    { id: uuidv4(), title: 'X-Men: First Class', to: '/products/x-men-first-class' },
                ],
            },
            {
                id: uuidv4(),
                title: 'parts',
                children: [
                    { id: uuidv4(), title: 'The Departed', to: '/products/the-departed' },
                    { id: uuidv4(), title: 'The Wolf of Wall Street', to: '/products/wolf-of-wall-street' },
                    { id: uuidv4(), title: 'The Shawshank Redemption', to: '/products/shawshank-redemption' },
                    { id: uuidv4(), title: 'Saving Private Ryan', to: '/products/saving-private-ryan' },
                    { id: uuidv4(), title: 'Inception', to: '/products/inception' },
                    { id: uuidv4(), title: 'The Hobbit', to: '/products/the-hobbit' },
                ],
            },
        ],
    },
];
