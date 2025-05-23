
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContextProvider';
import { Outlet, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Navigate } from 'react-router-dom';
import { useLayoutEffect } from 'react';
import LoginPrompt from '../pages/auth/LoginPrompt';


// this is not working properly causing bad ux , fix it.
const ProtectedRoutes = ({children}) => {
  const { isAuthenticated, loading } = useContext(AuthContext);
  // Show toast synchronously before paint when unauthenticated
  useLayoutEffect(() => {
    if (!loading && !isAuthenticated) {
      toast.error('Please login to continue',{
        position: "bottom-right"
      });
    }
  }, []);

  return isAuthenticated ? children : <LoginPrompt />;
};


export default ProtectedRoutes