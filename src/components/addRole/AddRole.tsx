'use client'; // Important for Next.js App Router

import React, { useEffect, useState } from 'react';
import styles from './addRole.module.css';
import { createRole } from '@/actions/team';
import { tasks } from '@/shared/tasks';
import { toast } from 'sonner';



const AddRole = ({team,role}: { team:{
  roles: {
      id: string;
      name: string;
      tasks: string[];
      teamId: string;
  }[];
} & {
  id: string;
  name: string;
  ownerId: string;
},role?:  {
  id: string;
  name: string;
  tasks: string[];
  teamId: string;
} }) => {
  const [switches, setSwitches] = useState(tasks);
  const [roleName, setRoleName] = useState('');

  const toggleSwitch = (id: number) => {
    setSwitches((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, state: !task.state } : task
      )
    );
  };

  const handleCreateRole = async () => {
    const selectedTasks = switches.filter((task) => task.state).map((task) => task.category);

    if (!roleName.trim()) {
      toast.error("Please enter a role name.");
      return;
    }
    if (!team?.id) {
      toast.error("Team not found or invalid.");
      return;
    }
    try {
      await createRole(selectedTasks, roleName,team?.id);
      toast.success("Role created successfully!");

      // Reset state if needed
      setRoleName('');
      setSwitches(tasks);
    } catch (error) {
      console.error("Error creating role:", error);
      alert("Failed to create role.");
    }
  };

  return (
    <div className={styles["task-role"]}>
      <div className={styles["task-role-header"]}>
        <h2 className={styles.nRoleTitle}>role's name</h2>
        <input
          type="text"
          placeholder="name of role"
          name="role-name"
          value={roleName}
          onChange={(e) => setRoleName(e.target.value)}
        />
      </div>

      <div className={styles["task-role-middle"]}>
        <h2 className={styles.tRoleTitle}>role's tasks</h2>
        <div className={styles["task-grid"]}>
          <div className={styles["task-grid-collection-phoneScreen"]}>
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
          <div className={styles["task-grid-collection"]}>
            {switches.slice(0, 4).map((task) => (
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
          <div className={styles["task-grid-collection-bigScreen"]}>
            {switches.slice(0, 5).map((task) => (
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
          <div className={styles["task-grid-collection"]}>
            {switches.slice(4, 8).map((task) => (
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
          <div className={styles["task-grid-collection-bigScreen"]}>
            {switches.slice(5, 10).map((task) => (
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
          <div className={styles["task-grid-collection"]}>
            {switches.slice(8, 12).map((task) => (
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
          <div className={styles["task-grid-collection-bigScreen"]}>
            {switches.slice(10, 15).map((task) => (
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
          <div className={styles["task-grid-collection"]}>
            {switches.slice(12, 15).map((task) => (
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
      </div>

      <button className={styles.createTeamButton} onClick={handleCreateRole}>
        Create Role
      </button>
    </div>
  );
};

export default AddRole;
