// import { useState } from "react";
// // import { AUTH_URL, REFRESH_TOKEN } from "../../constants";
// import { useNavigate } from "react-router-dom"; 
// // import { ACCESS_TOKEN,REFRESH_TOKEN } from "../../constants.js";
// import { Link } from "react-router-dom";
import FullScreenSection from "../../components/shared/FullScreenSection";
import { useFormState } from "../../utils/custom-hooks";
import { LOGIN_CONFIG } from "../../utils/form-config/loginConfig";
import InputBox from "../../components/shared/form/InputBox";
import FormButton from "../../components/shared/form/FormButton";
import {LOGIN_URL} from "../../utils/requestConfig";
import { LOGIN_VALIDATION_CONFIG } from "../../utils/form-validators/authValidators";
import { REQ_METHOD_POST } from "../../utils/requestConfig";

// import { get_login_token } from "../utils/helper.js";




const LoginPage = () =>{
    
  const redirectTo = '/'
  const redirectWithData = false;  
  const {errorState,setErrorState,formData,setFormData,isSubmitting,handleFormSubmit} = useFormState(LOGIN_CONFIG?.formState,{}); 
    return (
        <FullScreenSection>
        <main className="max-w-3xl  w-full  p-4 lg:p-11 ">
            <div className="flex bg-emerald-300 w-full h-full shadow-2xl ">
                <div id="left" className="hidden lg:w-2/5 lg:flex lg:py-8 lg:px-6 lg:flex-col lg:justify-between">
                        <h1 className="text-center">
                            <span className="text-3xl font-medium ">{LOGIN_CONFIG?.textConfig?.heading}</span>
                            <p className="text-lg text-gray-500 dark:text-blue-400 mt-4">{LOGIN_CONFIG?.textConfig?.subheading}</p>
                        </h1>
                        <h2 className=" font-semibold pl-2">
                            <p className="flex flex-row pb-4 text-3xl gap-2">
                            {LOGIN_CONFIG?.brand?.icon}
                            {LOGIN_CONFIG?.brand?.title}
                           </p>
                            <p className="font-semibold text-xl pb-4">{LOGIN_CONFIG?.brand?.tagline}</p>
                        </h2>
                </div>
                <div id="right" className="flex w-full lg:w-3/5 items-center justify-center">
                    <div className=" bg-white dark:bg-gray-900 w-full p-12 md:p-6  h-full lg:px-20 lg:py-10">
                        {/* <form action="" onSubmit={(e)=>{
                            e.preventDefault()
                            get_login_token(email,password)
                        }}>

                        <div id="login" className="flex flex-col gap-4 " >    
                            <div className="text-center ">
                                <h2 className="text-3xl font-bold text-gray-700 dark:text-gray-300 mb-4">Login</h2>
                            </div>
                            <div className="relative flex flex-wrap ">
                                <input type="email"
                                    className="relative w-full py-4 pl-4 lg:py-3  mb-2 text-sm border rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                                    onChange={(e)=>{
                                        Setemail(e.target.value);
                                    }} placeholder="yourname@gmail.com" required/>
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Email
                                    address</span>
                            </div>                            
                            <div className="relative flex flex-wrap items-center ">
                                <input type="password"
                                    className="relative w-full py-4 pl-4 lg:py-3 mb-2 text-sm border rounded dark:text-gray-300 dark:border-gray-800 md:mb-0 dark:bg-gray-700"
                                    onChange={(e)=>{
                                        Setpassword(e.target.value);
                                    }} placeholder="your password ..." required/>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"
                                    className="absolute right-0 mr-3 dark:text-gray-300" fill="currentColor"
                                    viewBox="0 0 16 16">
                                    <path
                                        d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z">
                                    </path>
                                    <path
                                        d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z">
                                    </path>
                                    <path
                                        d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z">
                                    </path>
                                </svg>
                                <span
                                    className="absolute top-0 left-0 inline-block px-1 ml-4 -mt-2 text-xs text-gray-500 bg-white dark:text-gray-300 dark:bg-gray-800">Password
                                </span>
                            </div>
                            <button
                                className="w-full p-2 font-semibold text-base  bg-emerald-300 rounded dark:bg-blue-500 hover:shadow-[inset_0px_0px_10px_20px_rgba(0,0,0,0.06)] "
                                type="submit">LOGIN
                            </button>
                            </div>
                            <div className="flex py-3 px-1">
                                <label className="w-1/2 text-xs flex items-center " ><input type="checkbox"/>  Remember Me</label>
                                <a href="#"
                                    className="w-1/2 text-right text-sm font-semibold text-blue-700 hover:underline dark:text-blue-300 dark:hover:text-blue-500">
                                    Forgot password?
                                </a>
                            </div>
                            <div className="divider text-xs">OR</div>
                            <div className="flex justify-center items-center p-2 rounded border-[1px] border-gray-400 hover:border-current cursor-pointer"><span className="inline-block px-2" >
                                <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 256 262"><path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/><path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/><path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"/><path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/></svg>
                            </span>Login with Google
                            </div>
                            <p className="mt-4 text-sm text-gray-700 dark:text-gray-400 text-center"> New to Clothify ? <Link to={'/register'}
                                    className="font-bold text-base text-blue-500 hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-400">
                                     Create an Account</Link>
                            </p>
                            
                        </form> */}
                         <form noValidate className=" flex flex-col" onSubmit={
                            (e)=>{
                                e.preventDefault();
                                try{
                                handleFormSubmit(LOGIN_URL,REQ_METHOD_POST,formData,LOGIN_VALIDATION_CONFIG,redirectTo,redirectWithData);
                                }catch(err){
                                console.log(err);
                                }
                            }}> 
                            <h1 className="text-3xl text-center font-semibold">{LOGIN_CONFIG?.formConfig?.formtitle}</h1>
                            {LOGIN_CONFIG?.formConfig?.inputBoxes?.map((box)=>{
                                  return <InputBox props={{type:box?.type,label:box?.label,placeholder:box?.placeholder,name:box?.name,id:box?.id}} stateUpdater={setFormData} stateData={formData} errorState={errorState} errorUpdater={setErrorState}/>
                            })}  
                            {LOGIN_CONFIG?.formConfig?.buttons?.map((btn)=>{
                                  return <FormButton text={btn?.text} type={btn?.type} status={isSubmitting}/>
                            })}  
                            {/* <ActionLink element={<div className='font-semibold text-md text-gray-500 mx-4'>Don't have an account?<span className='text-blue-500 hover:opacity-70 hover:underline'> Sign up.</span></div>} link={'/signup'}/> */}
                            {/* <ActionLink element={<div className='font-semibold text-md text-blue-500  hover:opacity-70 mx-4 text-center hover:underline'>Forgot Password ?</div>} link={'/forgot-password'}/> */}
                            {/* <div className='my-6 border border-gray-200 md:my-4 '></div> */}
                            {/* <LoginIcons/> */}
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </FullScreenSection>
    );
}

export default LoginPage;