'use client';

import React, { useEffect, useState } from 'react';
import styles from './EditRole.module.css';
import { tasks } from '@/shared/tasks';
import { toast } from 'sonner';
import { updateRole } from '@/actions/team'; // تأكد أن دالة التحديث موجودة هنا

const EditRole = ({ team, role }) => {
  const [switches, setSwitches] = useState(tasks);
  const [roleName, setRoleName] = useState(role?.name || '');

  useEffect(() => {
    if (role) {
      setRoleName(role.name);

      const updatedTasks = tasks.map(task => ({
        ...task,
        state: role.tasks.includes(task.category)
      }));

      setSwitches(updatedTasks);
    }
  }, [role]);

  const toggleSwitch = (id: number) => {
    setSwitches(prev =>
      prev.map(task =>
        task.id === id ? { ...task, state: !task.state } : task
      )
    );
  };

  const handleUpdateRole = async () => {
    const selectedTasks = switches.filter(task => task.state).map(task => task.category);

    if (!roleName.trim()) {
      toast.error("Please enter a role name.");
      return;
    }

    if (!team?.id || !role?.id) {
      toast.error("Team or role not found.");
      return;
    }

    try {
      await updateRole(role.id, selectedTasks, roleName, team.id);
      toast.success("Role updated successfully!");
    } catch (error) {
      console.error("Error updating role:", error);
      toast.error("Failed to update role.");
    }
  };

  return (
    <div className={styles["task-role"]}>
      <div className={styles["task-role-header"]}>
        <h2 className={styles.nRoleTitle}>Edit Role Name</h2>
        <input
          type="text"
          placeholder="Role name"
          name="role-name"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
        />
      </div>

      <div className={styles["task-role-middle"]}>
        <h2 className={styles.tRoleTitle}>Edit Role Tasks</h2>
        <div className={styles["task-grid"]}>
          {switches.map((task) => (
            <div key={task.id} className={styles["task-item"]}>
              <span>{task.category}</span>
              <button
                onClick={() => toggleSwitch(task.id)}
                className={`${styles["toggle-btn"]} ${task.state ? styles.active : ""}`}
              >
                <div className={`${styles["toggle-thumb"]} ${task.state ? styles.active : ""}`}></div>
              </button>
            </div>
          ))}
        </div>
      </div>

      <button className={styles.createTeamButton} onClick={handleUpdateRole}>
        Update Role
      </button>
    </div>
  );
};

export default EditRole;
