import React from 'react';
import { useNavigate } from 'react-router';
import { useLogin } from '../Context/LoginContext/LoginContext';
import sam from '../../assets/Sam.jpg';
import sandy from '../../assets/Sandy.jpg';
import styles from './Homepage.module.css';

function Homepage() {
    const { toggleLogin } = useLogin();

    const navigate = useNavigate();

    const toBlogposts = () => {
        navigate('/posts');
    };
    
    return (
        <div className='body'>
            <div className={styles.main}>
                <h2>Welcome to My Blog!</h2>
                <h5>
                    My name is Jon, I'm a computer science student at the University of North Carolina at Charlotte.
                    I made this blog to be a place that I can use to hone my skills as a fledgling web developer, as well
                    as to be an outlet to get my thoughts out somewhere {'('}on the rare occasion that I have any{')'}. I
                    hope you consider sticking around to see how the place changes!
                </h5>
                <div className={styles.callToAction}>
                    <div className={styles.actionPost}>
                        <h6>Feel free to take a look at any posts made so far!</h6>
                        <input type="button" value='Blog Posts' className={styles.postButton} onClick={toBlogposts}/>
                    </div>
                    <div className={styles.actionLogin}>
                        <h6>If you'd like to comment on posts, please log in.</h6>
                        <input type="button" value='Login' className={styles.loginButton} onClick={toggleLogin}/>
                    </div>
                </div>
                <h5>
                    The creation of this blog would not have been possible without the crucial input 
                    and unwavering work ethic of the following team members:
                </h5>
                <div className={styles.imagesBox}>
                    <div className={styles.imagesDiv}>
                        <h6><em><strong>Sam</strong> - Chief Treat Technology Officer</em></h6>
                        <img src={sam} alt="Sam" />
                    </div>
                    <div className={styles.imagesDiv}>
                        <h6><em><strong>Sandy</strong> - Lead Bark-End Developer</em></h6>
                        <img src={sandy} alt="Sandy" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Homepage;