import React from 'react'
import Role from "@/components/role/Role"
import { findTeam } from '@/actions/team'
const page = async () => {
  const team = await findTeam()
  
  return (
    <div>
      <Role team={team} />
    </div>
  )
}

export default page
