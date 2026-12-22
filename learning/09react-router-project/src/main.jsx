import { lazy, Suspense, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './index.css';
import App from './App.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import Login from './pages/Login.jsx';
import User from './pages/User.jsx';
import Users from './pages/Users.jsx';
import Form from './pages/Form.jsx';
import Registration from './pages/Registration.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';

// Lazy loading Dashboard
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'));

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            // Home page
            {
                index: true,
                element: <Home />
            },

            // About page
            {
                path: 'about',
                element: <About />
            },

            // Contact page
            {
                path: 'contact',
                element: <Contact />
            },

            // Login page
            {
                path: 'login',
                element: <Login />
            },
            {
              path: 'form',
              element: <Form />
            },
            {
              path: 'registration',
              element: <Registration />
            },
            // Protected Dashboard
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: 'dashboard',
                        element: (
                            <Suspense fallback={<h2>Loading Dashboard...</h2>}>
                                <Dashboard />
                            </Suspense>
                        )
                    }
                ]
            },

            // Dynamic route
            {
                path: 'user/:userid',
                element: <User />
            },

            // Users page
            {
                path: 'users',
                element: <Users />
            }
        ]
    },

    // 404 Not Found
    {
        path: '*',
        element: <NotFound />
    }
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);