import React, { useState } from 'react';
import styles from './Contact.module.css';

function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: ''
    });

    const submitMessage = (e) => {
        e.preventDefault();
        console.log(form);
        setForm({...form, name: '', email: '', message: ''});
    };
    
    return (
        <div className='body'>
            <div className={styles.form}>
                <h2>Contact</h2>
                <form className={styles.formBox} onSubmit={submitMessage}>
                    <h3>Use the form below to leave me a message!</h3>
                    <input 
                        minLength={3}
                        type="text"
                        placeholder='Name'
                        name="name"
                        autoComplete='on'
                        value={form.name}
                        onChange={(e) => setForm({...form, name: e.target.value})}
                    />
                    <input 
                        type='email'
                        placeholder='Email'
                        name="email"
                        autoComplete='on'
                        value={form.email}
                        onChange={(e) => setForm({...form, email: e.target.value})}
                    />
                    <textarea 
                        name="message"
                        placeholder='Leave a Message!'
                        cols={30}
                        rows={10}
                        value={form.message}
                        onChange={(e) => setForm({...form, message: e.target.value})}
                    />
                    <button type="submit">Send</button>
                </form>
            </div>
        </div>
    )
}

export default Contact;