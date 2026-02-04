'use client';

import React, { useState, FormEvent } from 'react';
import Link from 'next/link';
import styles from './cTeam.module.css';
import { Input } from '../ui/input';
import { updateTeam } from '@/actions/team'; // import your update function
import { toast } from 'sonner';

const CTeam = ({ team }) => {
  // Create state to hold the updated team name
  const [teamName, setTeamName] = useState(team?.name || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Handle form submission to update team name
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // Call your backend update action
      await updateTeam({ id: team.id, name: teamName });
      toast.success('Team name updated successfully!');
      // You might redirect or show a success message here.
      // For example: router.push('/home/teamMembers');
    } catch (err: any) {
      setError('Failed to update team name.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.cTeam} onSubmit={handleSubmit}>
      <div className={styles.nameOfTeam}>
        <label htmlFor="teamName">Name of Team</label>
        <Input
          id="teamName"
          type="text"
          value={teamName}
          onChange={(e) => setTeamName(e.target.value)}
          placeholder="Name of team"
        />
      </div>
      <label>Roles of Members</label>
      <div className={styles.roleLocation}>
        {team?.roles?.map((role, idx) => (
          <div key={idx} className={styles.addedRole}>
            <div className={styles.roleAddedInput}>
              <h3>{role.name}</h3>
              <Link href={`/home/teamCreation/addRole/${role?.id}`}>
                <span>
                  <img src="/general/settings (3).png" alt="settings" />
                </span>
              </Link>
            </div>
          </div>
        ))}
        <Link href="/home/teamCreation/addRole">
          <div className={styles.addRole}>
            <h3>Add Role</h3>
          </div>
        </Link>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Editing...' : 'Edit Your Team'}
      </button>
    </form>
  );
};

export default CTeam;
