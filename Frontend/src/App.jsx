import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './Components/Home';
import About from './Components/About';
import Signup from './Components/Signup';
import Login from './Components/Login';
import Packages from './Components/Packages';
import GuestRoute from './routes/GuestRoute';
import ProtectedRoute from './routes/ProtectedRoute';
import Admin_layout from './layouts/Admin_layout';
import Admin from './Components/Admin';

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "/about", element: <About /> },
        { path: '/packages', element: <Packages /> },
        
        {
          element: <GuestRoute />,
          children: [
            { path: '/signup', element: <Signup /> },
            { path: '/login', element: <Login /> },
          ],
        },

        {
          element: <ProtectedRoute />,
          children: [

          ],
        },
      ],
    },
    {
      element: <ProtectedRoute allowedRoles={['admin']} />,
      children: [
        {
          path: '/admin',
          element: <Admin_layout />,
          children: [{ index: true, element: <Admin /> }],
        },
      ],
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
