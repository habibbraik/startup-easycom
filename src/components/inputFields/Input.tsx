'use client';
// Input.tsx
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, className, ...props }) => {
  return (
    <div className={className}>
      <label htmlFor={props.id}>{label}</label>
      <input {...props} />
    </div>
  );
};

export default Input;

// import React from 'react';

// interface InputProps {
//     className?: string;
//     type: string;
//     placeholder?: string;
//     value?: string;
//     id?: string;
//     label?: string;
//     name?: string;
//     onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const Input: React.FC<InputProps> = ({
//     className,
//     type,
//     placeholder,
//     value,
//     id,
//     label,
//     name,
//     onChange,
// }) => {
//     return (
//         <div className={className}>
//             {label && <label htmlFor={id}>{label}</label>}
//             <input
//                 type={type}
//                 placeholder={placeholder}
//                 value={value}
//                 id={id}
//                 name={name}
//                 onChange={onChange}
//             />
//         </div>
//     );
// };

// export default Input;
