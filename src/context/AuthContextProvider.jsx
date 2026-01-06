
import { createContext , useEffect, useState} from "react";
import {LOGIN_URL} from "../utils/requestConfig";
import authApi from "../services/authApi";
import { VERIFY_AUTH_URL ,REFRESH_TOKEN_URL,LOGOUT_URL} from "../utils/requestConfig";
import { toast } from "react-toastify";
const INTERVAL = 10 * 60 * 1000; // 10 minute

export const AuthContext = createContext({
    user : null,
    isAuthenticated : false,
    loading : true,
});


const AuthContextWrapper = ({children}) => {
    const [user, setUser] = useState("user");
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [loading, setLoading] = useState(true);

    async function checkAuth(){
        try{
            const res = await authApi.get(VERIFY_AUTH_URL);
            if(res && res.status === 200){
                console.log(res?.data?.success?.data);
                setUser(res?.data?.success[0]?.data);
                setIsAuthenticated(true);
            }
        }catch(err){
            try{
                const refresh = await authApi.get(REFRESH_TOKEN_URL);
                if(refresh && refresh.status === 200){
                    checkAuth();
                }
            }catch(err){
                console.log(err);
            }
        }finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        checkAuth();
        const interval = setInterval(() => {
            checkAuth();
        }, INTERVAL); // Check every 10 minute
        return () => clearInterval(interval);
    },[]);

    const login = async (reqData) => {
        try{
            const res = await authApi.post(LOGIN_URL,reqData);
            if(res && res.status === 200){
                setUser(reqData?.email);
                setIsAuthenticated(true);
            }
            return res;
        }catch(err){
            console.log(err);
            return err;
        }
    };

    const logout = async () => {
        try{
            const res = await authApi.get(LOGOUT_URL);
            if(res && res.status === 200){
                setUser(null);
                setIsAuthenticated(false);
                toast.success(res?.data?.success[0]?.msg);
            }
        }catch(err){
            console.log(err);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated,loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}


AuthContext.displayName = "AuthContext";

export default AuthContextWrapper;
