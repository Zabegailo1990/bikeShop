import { useRoutes } from 'react-router-dom';

//layouts
import { MainLayout } from '../layouts/mainLayout';

//route pages
import { homeRoute } from '@/pages/home';
import { aboutRoute } from '@/pages/about';

const routes = [
    {
        element: <MainLayout />,
        children: [homeRoute, aboutRoute],
    },
];

export const AppRouter = () => {
    return useRoutes(routes);
};
