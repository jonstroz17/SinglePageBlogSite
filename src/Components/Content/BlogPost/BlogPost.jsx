import React from 'react';
import { Link } from 'react-router';
import styles from './BlogPost.module.css';

function BlogPost() {
    return (
        <div className='body'>
            <ul className={styles.postList}>
                <li>
                    <h2><Link to="/posts/1">Blog Post #1: Introducing Myself</Link></h2>
                </li>
                <li>
                    <h2><Link to="/posts/2">Blog Post #2: Filling Space</Link></h2>
                </li>
                <li>
                    <h2><Link to="/posts/3">Blog Post #3: Another Day, Another Blog Post</Link></h2>
                </li>
                <li>
                    <h5><Link to="/posts/0">See All Posts {'>'}</Link></h5>
                </li>
            </ul>
        </div>
    )
}

export default BlogPost;