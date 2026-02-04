import { findTeam } from "@/actions/team"
import NoTeamPage from "@/components/noTeamPage/NoTeamPage"
const page = async() => {
  let team = await findTeam()

  return (
    <div>
      <NoTeamPage team={team}/>
    </div>
  )
}

export default page
