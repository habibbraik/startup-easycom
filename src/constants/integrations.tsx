import { InstagramDuoToneBlue } from "@/icons"
import { FacebookDuoToneBlue } from "@/icons/facebook-duotone-blue"

type Props = {
  title: string
  strategy: 'INSTAGRAM' | 'FACEBOOK'
}

export const INTEGRATION_CARDS: Props[] = [
  {
    title: 'instagram',
    strategy: 'INSTAGRAM',
  },
  {
    title: 'facebook',
    strategy: 'FACEBOOK',
  }

]
