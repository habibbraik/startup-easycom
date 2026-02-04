'use client'; // Only required if you're using Next.js 13's App Router

import React from 'react';
import { IoMdClose } from "react-icons/io";
import styles from './uploadImage.module.css';

const UploadImage = ({ file, handleFileChange, removeFile }) => {
  return (
    <div className={styles["upload-add-employee-container"]}>
      <label
        htmlFor="file-add-employee-upload"
        className={file ? `${styles["upload-add-employee-box"]} ${styles.fill}` : styles["upload-add-employee-box"]}
      >
        {file ? (
          <>
            <img
              src={URL.createObjectURL(file)}
              alt="Uploaded"
              className={styles["preview-add-employee-image"]}
            />
            <span className={styles["remove-add-employee-btn"]} onClick={removeFile}>
              <IoMdClose />
            </span>
          </>
        ) : (
          <div className={styles["upload-add-employee-placeholder"]}>
            <span className={styles["upload-add-employee-icon"]}>📷</span>
            <p>Upload Image</p>
          </div>
        )}
        <input
          id="file-add-employee-upload"
          type="file"
          onChange={handleFileChange}
          accept="image/*"
        />
      </label>
    </div>
  );
};

export default UploadImage;
