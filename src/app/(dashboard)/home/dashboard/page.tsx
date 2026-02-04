import { onBoardUser } from "@/actions/user"
import { redirect } from "next/navigation"


const Page = async () => {
  const user = await onBoardUser()

  // if (!user || user.status !== 200) {
  //   redirect('/sign-in')
  // }

  redirect(`/home/dashboard/${user.data?.firstname}${user.data?.lastname}`)
}

export default Page

