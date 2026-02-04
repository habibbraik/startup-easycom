import React from 'react'
import AddEmployee from "@/components/teamCreation/addEmployee/AddEmployee"
import { findTeam } from '@/actions/team'

const page = async () => {
  const team = await findTeam()
  return (
    <div>
    <AddEmployee team={team} />
    </div>
  )
}

export default page
