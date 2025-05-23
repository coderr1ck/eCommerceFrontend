
import { FcGoogle } from "react-icons/fc";
import { brandConfig } from "./brandConfig";
const auth_uri = import.meta.env.VITE_BACKEND_AUTH_URI;


export const LOGIN_CONFIG = {
       brand: brandConfig,
        textConfig:{
            heading:"Welcome",
            subheading:"Sign in with your login credentials."
        },
        formConfig:{
            formtitle:'Login',
            inputBoxes:[
               {key:1,type:"email",label:"Email",placeholder:"Enter your email",name:"email",id:"userEmail"},
               {key:2,type:"password",label:"Password",placeholder:"Enter your password",name:"password",id:"userPass"}
            ],
            buttons:[
                {key:3,type:"submit",text:"Login"}
            ],
            sso_buttons:[
                { 
                    key:4,
                    text:"Login with Google", 
                    icon:<FcGoogle size={20}/>, 
                    style:'bg-white outline outline-black/30 hover:outline-black w-full',
                    link: `${auth_uri}/api/auth/google`,
                }
            ],
            links:[
                {
                    key:5,
                    element:<div className='font-semibold text-md text-gray-500 '>Don't have an account?<span className='text-blue-500 hover:opacity-70 hover:underline'> Sign up.</span></div>,
                    link:'/register'
                },
                {
                    key:6,
                    element:<div className='w-full  text-center font-semibold text-md  text-blue-500  hover:opacity-70  hover:underline'>Forgot Password ?</div>,
                     link:'/forgot-password'    
                }
            ]
        },
        formState:{
            email:'',
            password:''
        }
}
                            