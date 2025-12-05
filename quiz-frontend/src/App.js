
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router';
import './App.css'
import PublicPages from './pages/PublicPages';
import AdminPages from './pages/AdminPages';
import Layout from './pages/Layout';

const router = createBrowserRouter([
  
  
  {
    path: "/",
    element: <Layout />,   
    children: [
      {
        index: true, 
        element: <Navigate to="/kezdolap" replace />,
      },
      {
        path: "kezdolap",
        element: <PublicPages />,
      },
      {
        path: "ujquiz",
        children: [
          {
            index: true,
            element: <AdminPages />,
          }
        ],
      }
    ],
  },

  
  {
    path: "*",
    element: (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>404 - Az oldal nem található</h1>
        <a href="/login">Vissza a főoldalra</a>
      </div>
    ),
  },
]);


export default function App() {
  return (
      <RouterProvider router={router} />
  );
}
