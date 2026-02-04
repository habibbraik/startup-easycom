'use client';

import React, { useState } from 'react';
import UploadImage from '@/components/teamCreation/addEmployee/uploadImage/UploadImage';
import styles from './newEmployee.module.css';
import Input from '../inputFields/Input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { inviteEmployee } from '@/actions/team'; // استيراد دالة الدعوة

const NewEmployee = ({ team }) => {
  const [file, setFile] = useState<File | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>('');

  const roles = team?.roles ?? [];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const handleRoleChange = (role: string) => {
    setSelectedRole(role);
  };

  return (
    <div className={styles.newEmployee}>
      <form action={inviteEmployee} className={styles.newEmployeeForm}>
        <div className={styles.contentNewEmployeeForm}>
          <div className={styles.contentContentEmployeeForm}>
            <Input
              className={styles.singleInputNewEmployee}
              label="Name of Employee"
              type="text"
              placeholder="Name of Employee"
              id="employeeName"
              name="employeeName"
            />
            <Input
              className={styles.singleInputNewEmployee}
              label="Email"
              type="email"
              placeholder="Email"
              id="employeeEmail"
              name="employeeEmail"
            />
          </div>
          <div className={styles.contentContentEmployeeForm}>
            <label htmlFor="employeeRole" className="text-white">
              Role of Employee
            </label>
            <Select onValueChange={handleRoleChange}>
              <SelectTrigger className={styles.singleInputNewEmployee} id="employeeRole">
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent className={styles.selectContent}>
                {roles.map((role, index) => (
                  <SelectItem key={index} value={role.id} className={styles.selectItem}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input type="hidden" name="employeeRole" value={selectedRole} />
          </div>
          <div className={styles.contentImageUploadEmployee}>
            <UploadImage file={file} handleFileChange={handleFileChange} removeFile={removeFile} />
          </div>
        </div>
        <button type="submit">Send Invitation</button>
      </form>
    </div>
  );
};

export default NewEmployee;
