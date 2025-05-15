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
import ActionLink from "../../components/shared/form/ActionLink";

// import { get_login_token } from "../utils/helper.js";




const LoginPage = () =>{
    
  const redirectTo = '/'
  const redirectWithData = false;  
  const {errorState,setErrorState,formData,setFormData,isSubmitting,handleFormSubmit} = useFormState(LOGIN_CONFIG?.formState,{});
  if(!LOGIN_CONFIG) return null; 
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
                                  return <InputBox key={box?.key} props={{type:box?.type,label:box?.label,placeholder:box?.placeholder,name:box?.name,id:box?.id}} stateUpdater={setFormData} stateData={formData} errorState={errorState} errorUpdater={setErrorState}/>
                            })}  
                            {LOGIN_CONFIG?.formConfig?.buttons?.map((btn)=>{
                                  return <FormButton key={btn?.key} text={btn?.text} type={btn?.type} status={isSubmitting}/>
                            })}  
                            <div className=' border border-gray-200  '></div>
                            {LOGIN_CONFIG?.formConfig?.sso_buttons?.map((btn)=>{
                                  return <FormButton key={btn?.key} text={btn?.text} type={btn?.type} style={btn?.style} beforeIcon={btn?.icon} />
                            })}  
                            {LOGIN_CONFIG?.formConfig?.links?.map((link)=>{
                                  return <ActionLink key={link?.key} element={link?.element} link={link?.link} />
                            })}  
                            
                        </form>
                    </div>
                </div>
            </div>
        </main>
    </FullScreenSection>
    );
}

export default LoginPage;