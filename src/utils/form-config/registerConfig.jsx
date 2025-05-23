
import { FcGoogle } from "react-icons/fc";
import { brandConfig } from "./brandConfig";
const auth_uri = import.meta.env.VITE_BACKEND_AUTH_URI;

export const SIGNUP_CONFIG = {
        brand: brandConfig,
        textConfig:{
            heading:"Welcome",
            subheading:"Register now with your Email."
        },
        formConfig:{
            formtitle:'Sign Up',
            inputBoxes:[
               {key:1,type:"email",label:"Email",placeholder:"Enter your email",name:"email",id:"userEmail"},
               {key:2,type:"password",label:"Password",placeholder:"Enter your password",name:"password",id:"userPass"},
               {key:3,type:"password",label:"Confirm Password",placeholder:"Enter confirm password",name:"password2",id:"userConfPass"}
            ],
            buttons:[
                {key:4,type:"submit",text:"Sign Up"}
            ],
            sso_buttons:[
                { 
                    key:5,
                    text:"Login with Google", 
                    icon:<FcGoogle size={20}/>, 
                    style:'bg-white outline outline-black/30 hover:outline-black w-full',
                    link: `${auth_uri}/api/auth/google`,
                }
            ],
            links:[
                {
                key:6,
                element : <div className='font-semibold text-md text-gray-500 '>Already have an account?<span className='text-blue-500 hover:opacity-70 hover:underline'> Sign in.</span></div>,
                link:'/login'
                }
            ]
        },
        formState:{
            email:'',
            password:'',
            password2:''
        }
}
                            