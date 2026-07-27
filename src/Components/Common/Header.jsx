import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useLogin, useLoginData, useWantsToLogin } from '../Context/LoginContext/LoginContext';
import styles from './Header.module.css';

function Header() {
    const { login, logout, toggleLogin } = useLogin();
    const loginData = useLoginData();
    const loggingIn = useWantsToLogin();

    const navigate = useNavigate();

    const loginRef = useRef(null);
    
    const [loginForm, setLoginForm] = useState({
        username: '',
        password: ''
    });

    const userLogin = (e) => {
        e.preventDefault();
        login(() => (loginForm.username));
        setLoginForm({...loginForm, username: '', password: ''});
        toggleLogin();
        navigate('/posts');
    };

    useEffect(() => {
        if (loggingIn && loginRef.current) {
            loginRef.current.focus();
        }
    }, [loggingIn]);
    
    return (
        <div className={styles.heading}>
            <div className={styles.header}>
                <h1>Jon's Blog</h1>
                <nav>
                    <ul className={styles.navList}>
                        <li className={styles.navItem}><Link to="/">Home</Link></li>
                        <li className={styles.navItem}><Link to="/posts">Posts</Link></li>
                        <li className={styles.navItem}><Link to="/contact">Contact</Link></li>
                        <li className={styles.navItem}>
                            {loginData !== '' ? (
                                <button className={styles.headerButton} onClick={logout}>
                                    <h6>Logout</h6>
                                </button>
                            ) : (
                                <button className={styles.headerButton} onClick={toggleLogin}>
                                    <h6>Login</h6>
                                </button>
                            )}
                        </li>
                    </ul>
                </nav>
            </div>
            {loggingIn && (
                <form className={styles.loginForm} onSubmit={userLogin}>
                    <input
                        ref={loginRef}
                        type="text"
                        name='username'
                        placeholder='Username'
                        minLength={2}
                        autoComplete='on'
                        className={styles.loginType}
                        value={loginForm.username}
                        onChange={(e) => setLoginForm({...loginForm, username: e.target.value})}
                    />
                    <input
                        type="password"
                        name='password'
                        placeholder='Password'
                        minLength={8}
                        autoComplete='on'
                        className={styles.loginType}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    />
                    <input
                        type="submit"
                        name='button'
                        value='Login'
                        className={styles.loginButton}
                    />
                </form>
            )}
        </div>
    )
}

export default Header;