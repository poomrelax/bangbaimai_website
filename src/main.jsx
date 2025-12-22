import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Detail from './components/detail/Detail.jsx';
import Login from './components/Login/Login.jsx';
import Register from './components/Register/Register.jsx';
import Setting_Shope from './components/Setting_Shope/Setting_Shope.jsx';
import Add from './components/Setting_Shope/Add/Add.jsx';
import Edit from './components/Setting_Shope/Edit/Edit.jsx';
import Card from './components/Card/Card.jsx';
import Order from './components/Order/Order.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>
  },
  {
    path: "/detail/:id",
    element: <Detail/>
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/register",
    element: <Register/>
  },
  {
    path: "/setting-shope",
    element: <Setting_Shope/>
  },
  {
    path: "/setting-shope/add",
    element: <Add/>
  },
  {
    path: "/setting-shope/edit/:id",
    element: <Edit/>
  },
  {
    path: "/card",
    element: <Card/>
  },
  {
    path: "/order",
    element: <Order/>
  },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
