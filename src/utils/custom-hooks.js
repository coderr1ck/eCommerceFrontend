import { useState } from "react";
import { toast } from "react-toastify";
import api from '../services/api';
import { REQ_METHOD_PUT } from "./requestConfig";
import { REQ_METHOD_GET } from "./requestConfig";
import { REQ_METHOD_POST } from "./requestConfig";
import { REQ_METHOD_DELETE } from "./requestConfig";
import { ERROR_RESPONSE } from "./requestConfig";
import { useNavigate } from "react-router-dom";

export function useFormState(formInitialStateConfig,formErrorStateConfig){
    const [formData,setFormData] = useState(formInitialStateConfig);
    const [isSubmitting,setIsSubmitting] = useState(false);
    const [errorState,setErrorState] = useState(formErrorStateConfig);
    const navigate = useNavigate();

    function validate(formData, validationConfig) {
    try{
        if(!formData || !validationConfig) return false;
        if(!Object.keys(validationConfig).length) return false;
        const newErrors = {};
      
        for (const field in validationConfig) {
          const value = formData[field];
          const fieldRules = validationConfig[field];
      
          for (const rule of fieldRules) { // for each rule (validation object) of field rules in validation config
            switch (rule.type) {
              case 'required':
                if (!value) {
                  newErrors[field] = rule.message;
                }
                break;
      
              case 'regex':
                if (value && !rule.value.test(value)) {
                  newErrors[field] = rule.message;
                }
                break;
      
              case 'minLength':
                if (value && value.length < rule.value) {
                  newErrors[field] = rule.message;
                }
                break;
                case 'matchField':
                    if (value && formData[rule?.fieldtoMatch] !== value) {
                        newErrors[field] = rule.message;
                    }
                    break;

              // Add more rule types as needed
            }
      
            // Stop checking further rules if one fails
            if (newErrors[field]) break;
          }
        }
        return newErrors; // return true if no errors
    }catch(err){
        console.log("fn(validate) : error while validating form fields :"+err);
    }
}

    async function handleFormSubmit(reqURL,reqMethod,reqData,validationConfig,redirectTo,redirectWithData){
        let isValid = false;
        console.log(reqData);
        try{
            setIsSubmitting(true);
            if(validationConfig){
                const errors = validate(formData,validationConfig);
                if(errors && Object.keys(errors).length>0){
                    setErrorState(errors);
                    console.log("Validation Failed :"+validationConfig);
                    return;
                }else{
                    isValid = true;
                }
            }else{
                console.log("EMPTY VALIDATION CONFIG : "+validationConfig);
            }
            const res = await callApi(reqURL,reqMethod,reqData);
            if(res && res.status === 200){
                toast.success(res?.data?.success[0]?.msg);
                // redirect to logic (modify this as per needs)
                    if(redirectTo && redirectWithData){
                        console.log('redirected with state data');
                        navigate(`${redirectTo}`,{state:{...reqData}});
                    }else if(redirectTo && !redirectWithData){
                        console.log('redirected with out state data');
                        navigate(`${redirectTo}`);
                    }else{
                        console.log("NOT REDIRECTED TO URL");
                    }
            }else if(res){
                toast.error((res?.response?.data?.errors?.[0]?.msg && res?.response?.data?.errors?.[0]?.msg) || ERROR_RESPONSE);
            }else{
                console.log("NO API CALL MADE");
            }
        }catch(err){
            console.log(err);
        }finally{
            if(isValid) setFormData(formInitialStateConfig);    
            setIsSubmitting(false);
        }
    }
    return {errorState,setErrorState,formData,setFormData,isSubmitting,handleFormSubmit};
  }



//   Custom async method than can be used to make api call with payload by
//  specifying method and url (easy for doing crud operatios);
// since it uses axios so any response except 200 is falls in catch block so we also that as response.
  export async function callApi(reqURL,reqMethod,reqData){
    try{
        let apiResponse = null;
        if(reqMethod && reqURL){
            if(reqMethod === REQ_METHOD_GET){
                apiResponse = await api.get(reqURL);
            }else if(reqMethod === REQ_METHOD_POST){
                if(reqData && Object.keys(reqData).length > 0){
                    apiResponse= await api.post(reqURL,reqData);
                }else{
                    console.log("POST DATA NOT PROVIDED");
                }
            }else if(reqMethod === REQ_METHOD_PUT){
                if(reqData && Object.keys(reqData).length > 0){
                    apiResponse = await api.put(reqURL,reqData);
                }else{
                    console.log("PUT DATA NOT PROVIDED");
                }
            }else if(reqMethod === REQ_METHOD_DELETE){
                apiResponse = await api.delete(reqURL);
            }else{
                console.log(reqMethod,reqURL,reqData);
            }
        }
        return apiResponse;
    }catch(err){
        console.log(err);
        return err;
    }
  }