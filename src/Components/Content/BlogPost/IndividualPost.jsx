import React from 'react';
import { useParams } from 'react-router';
import CommentForm from './CommentForm';
import styles from './IndividualPost.module.css';

function IndividualPost() {
    const post1 = {
        title: 'Blog Post #1: Introducing Myself',
        content: 'Hey guys! My name is Jon, and this is my first blogpost on my first blog! ' + 
            'I hope that you all stick around for my future posts.',
        author: 'Jon Stroz',
        date: '2026-07-21'
    };

    const post2 = {
        title: 'Blog Post #2: Filling Space',
        content: 'Hey guys! Jon here, just wanted to say a bunch of nothing to maximize ' + 
            'the amount of space I am using for testing purposes. Thanks for reading anyway, though!',
        author: 'Jon Stroz',
        date: '2026-07-22'
    };

    const post3 = {
        title: 'Blog Post #3: Another Day, Another Blog Post',
        content: 'Hello everybody. It\'s Jon again. I thought that I would make another post ' + 
            'seeing as it\'s been almost a whole day since the last one. Well, that was all I had ' + 
            'to say. Thanks for stopping by!',
        author: 'Jon Stroz',
        date: '2026-07-23'
    };

    const {id} = useParams();

    return (
        <div className='body'>
            {(parseInt(id) === 0 || parseInt(id) === 1) && (
                <div className={styles.blogpost}>
                    <div className={styles.post}>
                        <h2>{post1.title}</h2>
                        <p>{post1.content}</p>
                        <h6>Author: <em>{post1.author}</em></h6>
                        <h6>Date: <em>{post1.date}</em></h6>
                    </div>
                    <hr />
                    <CommentForm />
                </div>
            )}
            {(parseInt(id) === 0 || parseInt(id) === 2) && (
                <div className={styles.blogpost}>
                    <div className={styles.post}>
                        <h2>{post2.title}</h2>
                        <p>{post2.content}</p>
                        <h6>Author: <em>{post2.author}</em></h6>
                        <h6>Date: <em>{post2.date}</em></h6>
                    </div>
                    <hr />
                    <CommentForm />
                </div>
            )}
            {(parseInt(id) === 0 || parseInt(id) === 3) && (
                <div className={styles.blogpost}>
                    <div className={styles.post}>
                        <h2>{post3.title}</h2>
                        <p>{post3.content}</p>
                        <h6>Author: <em>{post3.author}</em></h6>
                        <h6>Date: <em>{post3.date}</em></h6>
                    </div>
                    <hr />
                    <CommentForm />
                </div>
            )}
        </div>
    )
}

export default IndividualPost;