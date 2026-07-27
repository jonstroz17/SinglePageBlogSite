import React, { useState } from 'react';
import LoginContext from './LoginContext';

export const LoginProvider = ({children}) => {
    const [userData, setUserData] = useState('');
    const [wantsToLogin, setWantsToLogin] = useState(false);

    const login = (username) => {
        setUserData(() => username);
    };

    const logout = () => {
        setUserData(() => '');
    };

    const toggleLogin = () => {
        setWantsToLogin(() => !wantsToLogin);
    };

    return (<LoginContext.Provider value={{
        userData,
        wantsToLogin,
        login,
        logout,
        toggleLogin
    }}>{children}</LoginContext.Provider>);
};