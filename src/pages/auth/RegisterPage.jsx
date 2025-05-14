import { useState } from 'react';
import { Link } from 'react-router-dom';
// import { get_registration_token } from '../utils/helper';

export const RegisterPage = () => {
    const[email,Setemail] = useState("");
    const[password,Setpassword] = useState("");
    const[password2,Setpassword2] = useState("");
    const[name,Setname] = useState("");

  return (
    <section className="bg-gray-200 w-screen h-screen flex items-center justify-center">
        <main className="max-w-3xl  w-full  lg:p-11 ">
            <div className="flex bg-emerald-300 w-full h-full shadow-2xl">
                <div id="left" className="hidden lg:w-2/5 lg:flex">
                    <div className="py-8 px-6 flex flex-col justify-between">
                        <div className="text-center">
                            <div className="text-center ">
                                <h2 className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-4">Sign Up</h2>
                            </div>
                            <p className="text-lg text-gray-500 dark:text-blue-400 mt-4">Register now with your Email or Mobile Number.</p>
                        </div>
                        <div>
                        <h1 className="text-2xl font-semibold font-Poppins pb-4 md:text-3xl mt-2">
                            <i className="uil uil-shopping-cart-alt"></i>
                           Clothify
                         </h1>
                        <p className="font-semibold text-xl pb-4"># Shopping made easy .</p>
                        </div>
                    </div>
                </div>
                <div id="right" className="w-full lg:w-3/5 bg-green-400 ">
                    <div className=" bg-white dark:bg-gray-900  p-6 h-full lg:px-20 lg:pt-12 ">
                        <form action="" onSubmit={(e)=>{
                            e.preventDefault()
                            get_registration_token(email,password,password2,name);
                        }}>



























                     <div id="login" className="flex flex-col gap-4 " >    
                            <div className="text-center lg:hidden">
                                <h2 className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-4">Sign Up</h2>
                            </div>
                            <div className="relative flex flex-wrap ">
                                <input type="email"
                                    className="relative w-full py-4 pl-4 lg:py-2  text-sm border rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                                    placeholder="yourname@gmail.com" required
                                    value={email}
                                    onChange={(e)=>{Setemail(e.target.value)}}
                                />
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Email
                                </span>
                            </div>
                            <div className="relative flex flex-wrap ">
                                <input type="text"
                                    className="relative w-full py-4 pl-4 lg:py-2   text-sm border rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                                    placeholder="Enter Your Name" required
                                    value={name}
                                    onChange={(e)=>{Setname(e.target.value)}}
                                    />
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Name
                                    </span>
                            </div>
                            <div className="relative flex flex-wrap items-center ">
                                <input type="password"
                                    className="relative w-full py-4 pl-4 lg:py-2  text-sm border rounded dark:text-gray-300 dark:border-gray-800 md:mb-0 dark:bg-gray-700"
                                    placeholder="Enter Your Password " required
                                    value={password}
                                    onChange={(e)=>{Setpassword(e.target.value)}}
                                    />
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Password
                                </span>
                            </div>
                            
                            <div className="relative flex flex-wrap items-center ">
                                <input type="password"
                                    className="relative w-full py-4 pl-4 lg:py-2  text-sm border rounded dark:text-gray-300 dark:border-gray-800 md:mb-0 dark:bg-gray-700"
                                    placeholder="Enter Confirm Password" required
                                    value={password2}
                                    onChange={(e)=>{Setpassword2(e.target.value)}}
                                    />
                                
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Confirm Password
                                </span>
                            </div>
                            <button
                                className="w-full p-2 font-semibold text-base bg-emerald-300 rounded dark:bg-blue-500 hover:shadow-[inset_0px_0px_10px_20px_rgba(0,0,0,0.06)]"
                                type="submit">Sign Up
                            </button>
                            </div>
                            
                            <div className="divider text-xs">OR</div>
                            <div className="flex justify-center items-center p-2 rounded border-[1px] border-gray-400 hover:border-current cursor-pointer"><span className="inline-block px-2" >
                                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 262"><path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/><path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/><path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"/><path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/></svg>
                            </span>Login with Google
                            </div>
                            <p className="mt-3 text-sm text-gray-700 dark:text-gray-400 text-center">Have an Account ? 
                            <Link to={'/login'} className="font-bold text-base text-blue-500 hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-400" >
                                 Login Here</Link>
                                 
                            </p>
                        
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </section>
  );
    }

export default RegisterPage;