import { createBrowserRouter } from 'react-router-dom'
import App from '../App.jsx';
import CartPage from '../pages/CartPage.jsx';
import ProductFilterPage from '../pages/ProductFilterPage.jsx';
import ProductDetailsPage from '../pages/ProductDetailPage.jsx';
import CheckOutPage from '../pages/CheckOutPage.jsx';
import ErrorPage from '../components/shared/ErrorPage.jsx';
import HomePage from '../pages/HomePage.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';

export const routerConfig = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement: <ErrorPage/>, // falback ui page generally used here.
    children: [
      {
        path: "/",
        // element: <ProtectedRoute children={<Outlet/>}/>,
        errorElement: <></>,
        children: [
          {
            path: "/",
            element: <HomePage/>,
            errorElement: <></>,
            children: [],
          },
          {
            path: "/cart",
            element: <CartPage/>,
            errorElement: <></>,
            children: [],
          },
          // {
          //   path: "/profile",
          //   element: <UserProfile/>,
          //   errorElement: <></>,
          //   children: [],
          // },
          {
            path: "/search/:search",
            element: <ProductFilterPage/>,
            errorElement: <></>,
            children: [],
          },
          {
            path: "/product/:id",
            element: <ProductDetailsPage/>,
            errorElement: <></>,
            children: [],
          },
          {
            path: "/checkout",
            element: <CheckOutPage/>,
            errorElement: <></>,
            children: [],
          },
        ],
      }
    ],
  },
  {
        path: "/login",
        element: <LoginPage/>,
        errorElement: <></>,
        children: [],
  },
  {
        path: "/register",
        element: <RegisterPage/>,
        errorElement: <></>,
        children: [],
      },
  {
    path:'*',
    element:<ErrorPage/>
  }
  
]);
