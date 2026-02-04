'use client'
import MediaComponent from '@/components/media'
import { getMedia } from '@/actions/funnels'
import { GetMediaFiles } from '@/lib/types'
import React, { useEffect, useState } from 'react'
import { useCurrentUser } from '@/hooks/use-current-user'


const MediaBucketTab = () => {
  const [data, setdata] = useState<GetMediaFiles>(null)
  const user = useCurrentUser()
  let userId = user?.id

  useEffect(() => {
    const fetchData = async () => {
      const response = await getMedia(userId as string)
      setdata(response)
    }
    fetchData()
  }, [userId])

  return (
    <div className="h-[900px] overflow-scroll p-4">
      <MediaComponent
        data={data}
      />
    </div>
  )
}

export default MediaBucketTab
