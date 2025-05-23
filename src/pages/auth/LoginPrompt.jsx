// LoginPrompt.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaShoppingBag, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const LoginPrompt = () => {
  const navigate = useNavigate();

  const handleLoginRedirect = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* Main content with centered card */}
      <main className="flex-grow flex items-center justify-center p-4 ">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl overflow-hidden md:scale-150 lg:scale-110">
          <div className="flex flex-col items-center space-y-1 pb-2 pt-6 px-6">
            <div className="flex items-center space-x-2 mb-2">
              <FaShoppingBag className="h-8 w-8 text-emerald-500" />
              <h2 className="text-2xl font-bold">Clothify</h2>
            </div>
            <p className="text-center text-gray-500">Access your fashion collection</p>
          </div>

          <div className="flex flex-col items-center space-y-4 py-4 px-6">
            <div className="text-center">
              <h1 className="text-xl font-medium mb-2">Welcome back!</h1>
              <p className="text-gray-500">Please login to continue exploring our collections</p>
            </div>
          </div>

          <div className="flex flex-col items-center pb-6 mx-14">
            <button
              onClick={handleLoginRedirect}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg w-full flex items-center justify-center"
            >
              Login to your account <FaArrowRight className="ml-2 h-4 w-4" />
            </button>

            <p className="mt-4 text-sm text-gray-500">
              New to Clothify?{' '}
              <Link to={'/register'}><span className="text-emerald-600 hover:underline">Create an account</span></Link>
            </p>
          </div>
        </div>
      </main>

    </div>
  );
};

export default LoginPrompt;
