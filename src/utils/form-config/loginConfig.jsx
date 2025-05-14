import { MdOutlineShoppingCart } from "react-icons/md";

export const LOGIN_CONFIG = {
      brand: {
        title: 'Clothify',
        icon: <MdOutlineShoppingCart/>,
        tagline: '# Shopping made easy ',
      },
        textConfig:{
            heading:"Welcome",
            subheading:"Sign in with your login credentials."
        },
        formConfig:{
            formtitle:'Login',
            inputBoxes:[
               {type:"email",label:"Email",placeholder:"Enter your email",name:"email",id:"userEmail"},
               {type:"password",label:"Password",placeholder:"Enter your password",name:"password",id:"userPass"}
            ],
            buttons:[
                {type:"submit",text:"Login"}
            ]
        },
        formState:{
            email:'',
            password:''
        }
}