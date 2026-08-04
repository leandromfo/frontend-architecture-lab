import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "./RootLayout";
import { Home } from "./views/Home";
import { Repositories } from "./views/repositories/Repositories";
import { RepositoryDetail } from "./views/RepositoryDetail";

export const routes = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/repositories',
                element: <Repositories />
            },
            {
                path: '/repositories/:name',
                element: <RepositoryDetail />
            }
        ]
    }
])