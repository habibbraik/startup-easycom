import React from 'react'
import Role2 from "@/components/role2/Role2"
import { findTeam } from '@/actions/team'

const page = async ({ params }: { params: { roleId: string } }) => {
     const team = await findTeam()
     if(!team) return null
     const role = team.roles.find((role) => role.id === params.roleId)
     console.log(role, 'role')
    if(!role) return null
  return (
    <div>
    <Role2 team={team}  role={role} />
  </div>
  )
}

export default page
