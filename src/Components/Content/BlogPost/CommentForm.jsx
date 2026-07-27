import React, { useState } from 'react';
import { useLoginData } from '../../Context/LoginContext/LoginContext';
import styles from './CommentForm.module.css';

function CommentForm() {
    const loginData = useLoginData();
    
    const [comment, setComment] = useState({
        name: '',
        content: ''
    });
    const [commentList, setCommentList] = useState([]);

    const addComment = (newComment) => {
        setCommentList([...commentList, newComment]);
        setComment({...comment, name: '', content: ''});
    };
  
    return (
    <div>
        <h3>Comments</h3>
        {loginData === '' ? <p className={styles.commentNotice}><em>You need to log in to post a comment.</em></p> : (
            <div className={styles.commentBox}>
                <h5>Post a comment!</h5>
                <textarea 
                    name="box"
                    placeholder='Leave a comment!'
                    cols={30}
                    rows={10}
                    value={comment.content}
                    onChange={(e) => setComment({...comment, name: loginData(), content: e.target.value})}
                />
                <input type="button" value='Post' onClick={() => addComment(comment)} />
            </div>
        )}
        <ul className={styles.postedComments}>
            <h5>Posts:</h5>
            {commentList.length < 1 ? <p><em>There are no comments yet.</em></p> : (
                commentList.map((value, index) => (
                    <li key={index} className={styles.comment}>
                        <h6>{value.name} said:</h6>
                        <p>"{value.content}"</p>
                    </li>
                ))
            )}
        </ul>
    </div>
  )
}

export default CommentForm;