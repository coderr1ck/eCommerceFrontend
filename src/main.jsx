import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { routerConfig } from './routes/AppRouterConfig';
import { RouterProvider } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import AuthContextWrapper from './context/AuthContextProvider.jsx';

const root = createRoot(document.getElementById('root'));
root.render(
  <>
  <AuthContextWrapper>    
    <RouterProvider router={routerConfig}/>
  </AuthContextWrapper>
  <ToastContainer/>
  </>
)


// createRoot(document.getElementById('root')).render(
//   // <StrictMode>
//     <App />
//   // </StrictMode>,
// )
