import React from 'react';
import AddPostLink from '../../components/addPostLink/AddPostLink';
import styles from './postLink.module.css';

const PostLink = ({id,product}) => {
  return (
    <div className={styles.postLink}>
      <AddPostLink id={id} product={product} />
    </div>
  );
};

export default PostLink;