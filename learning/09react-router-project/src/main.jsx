import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import User from './pages/User.jsx'

const router = createBrowserRouter([
  // {
  //   path: '/',
  //   element: <App />
  // },
  // {
  //   path: '/about',
  //   element: <About />
  // },
  // {
  //   path: '/contact',
  //   element: <Contact />
  // },
  // {
  //   path: '/login',
  //   element: <Login />

  // },
  // {
  //   path: '/dashboard',
  //   element: <Dashboard />
  // },
  // {
  //   path: '*',
  //   element: <NotFound />
  // },
  
  {
    path: '/',
    element: <App />,
    children: [
      {
        
        path: 'about',
        element: <About /> 
      },{
        path: 'contact',
        element: <Contact />
      },{
        path: 'login',
        element: <Login />
    
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },{
        path: 'user/:userid',
        element: <User />
      },
      
    ]
  },
  {
    path: '*',
    element: <NotFound />
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
