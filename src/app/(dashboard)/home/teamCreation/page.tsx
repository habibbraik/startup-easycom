import { findTeam } from '@/actions/team'
import TeamCreation from '@/components/teamCreation/TeamCreation'
const page = async() => {
  const team = await findTeam()
  // console.log(team,'team')
  return (
    <div>
     <TeamCreation team={team}/>
    </div>
  )
}

export default page
