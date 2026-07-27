import { createContext, useContext } from 'react';

const LoginContext = createContext();

export const useLoginData = () => {
    const { userData } = useContext(LoginContext);
    return userData;
};

export const useWantsToLogin = () => {
    const { wantsToLogin } = useContext(LoginContext);
    return wantsToLogin;
};

export const useLogin = () => useContext(LoginContext);

export default LoginContext;