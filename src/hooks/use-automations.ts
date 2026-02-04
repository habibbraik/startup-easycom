import { z } from 'zod'
import {
  createAutomations,
  createAutomations2,
  createProductsAu,
  deleteKeyword,
  saveKeyword,
  saveListener,
  savePosts,
  saveReels,
  saveStories,
  // saveReels,
  saveTrigger,
  updateAutomationName,
} from '@/actions/automations'
import { useMutationData } from './use-mutation-data'

import { useEffect, useRef, useState } from 'react'
import useZodForm from './use-zod-form'
import { AppDispatch, useAppSelector } from '@/redux/store'
import { useDispatch } from 'react-redux'
import { TRIGGER } from '@/redux/slices/automation'
import { saveAds } from '../actions/automations'
import { createProductAu } from '@/actions/automations/queries'
import { useRouter } from 'next/navigation'

// export const useCreateAutomation = (productId:string,id?: string) => {
//   const { isPending, mutate } = useMutationData(
//     ['create-automation'],
//     () => createAutomations(productId,id),
//     'user-automations'
//   )

//   return { isPending, mutate }
// }

export const useCreateAutomation = (productId: string, id?: string) => {
  const router = useRouter();

  const { mutate, isPending } = useMutationData(
    ["create-automation", productId],
    () => createAutomations(productId, id),
    "user-automations"
  );

  return { mutate, isPending };
};

export const useCreateAutomation2 = (id?: string) => {
  const { isPending, mutate } = useMutationData(
    ['create-automation'],
    () => createAutomations2(id),
    'user-automations'
  )

  return { isPending, mutate }
}

export const useCreateProduct = (id?: string) => {
  const { isPending, mutate } = useMutationData(
    ['create-product'],
    () => createProductsAu(id),
    'user-products'
  )

  return { isPending, mutate }
}

export const useEditAutomation = (automationId: string) => {
  const [edit, setEdit] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const enableEdit = () => setEdit(true)
  const disableEdit = () => setEdit(false)

  const { isPending, mutate } = useMutationData(
    ['update-automation'],
    (data: { name: string }) =>
      updateAutomationName(automationId, { name: data.name }),
    'automation-info',
    disableEdit
  )

  useEffect(() => {
    function handleClickOutside(this: Document, event: MouseEvent) {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node | null)
      ) {
        if (inputRef.current.value !== '') {
          mutate({ name: inputRef.current.value })
        } else {
          disableEdit()
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return {
    edit,
    enableEdit,
    disableEdit,
    inputRef,
    isPending,
  }
}

export const useListener = (id: string) => {
  const [listener, setListener] = useState<'MESSAGE' | 'SMARTAI' | null>(null)

  const promptSchema = z.object({
    prompt: z.string().min(1),
    reply: z.string(),
  })

  const { isPending, mutate } = useMutationData(
    ['create-lister'],
    (data: { prompt: string; reply: string }) =>
      saveListener(id, listener || 'MESSAGE', data.prompt, data.reply),
    'automation-info'
  )

  const { errors, onFormSubmit, register, reset, watch } = useZodForm(
    promptSchema,
    mutate
  )

  const onSetListener = (type: 'SMARTAI' | 'MESSAGE') => setListener(type)
  return { onSetListener, register, onFormSubmit, listener, isPending }
}

export const useTriggers = (id: string) => {
  const types = useAppSelector((state) => state.AutmationReducer.trigger?.types)
console.log(types)
  const dispatch: AppDispatch = useDispatch()

  const onSetTrigger = (type: 'COMMENT' | 'DM') =>
    dispatch(TRIGGER({ trigger: { type } }))

  const { isPending, mutate } = useMutationData(
    ['add-trigger'],
    (data: { types: string[] }) => saveTrigger(id, data.types),
    'automation-info'
  )

  const onSaveTrigger = () => mutate({ types })
  return { types, onSetTrigger, onSaveTrigger, isPending }
}

export const useKeywords = (id: string) => {
  const [keyword, setKeyword] = useState('')
  const onValueChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setKeyword(e.target.value)

  const { mutate } = useMutationData(
    ['add-keyword'],
    (data: { keyword: string }) => saveKeyword(id, data.keyword),
    'automation-info',
    () => setKeyword('')
  )

  const onKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
      mutate({ keyword })
      setKeyword('')
  }





  const { mutate: deleteMutation } = useMutationData(
    ['delete-keyword'],
    (data: { id: string }) => deleteKeyword(data.id),
    'automation-info'
  )

  return { keyword, onValueChange, onKeyPress, deleteMutation }
}

export const useAutomationPosts = (id: string) => {
  const [posts, setPosts] = useState<
    {
      postid: string
      caption?: string
      media: string
      mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
    }[]
  >([])

  const onSelectPost = (post: {
    postid: string
    caption?: string
    media: string
    mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  }) => {
    // console.log('morges',post)
    setPosts((prevItems) => {
      if (prevItems.find((p) => p.postid === post.postid)) {
        return prevItems.filter((item) => item.postid !== post.postid)
      } else {
        return [...prevItems, post]
      }
    })
    
  }

  const { mutate, isPending } = useMutationData(
    ['attach-posts'],
    () => savePosts(id, posts),
    'automation-info',
    () => setPosts([])
  )

  return { posts, onSelectPost, mutate, isPending }
}

export const useAutomationAds = (id: string) => {
  const [ads, setAds] = useState<
    {
      adId: string
      caption?: string
      media: string
      mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
    }[]
  >([])

  const onSelectAds = (ad: {
    adId: string
    caption?: string
    media: string
    mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
  }) => {
    setAds((prevItems) => {
      if (prevItems.find((p) => p.adId === ad.adId)) {
        return prevItems.filter((item) => item.adId !== ad.adId)
      } else {
        return [...prevItems, ad]
      }
    })
  }

  const { mutate, isPending } = useMutationData(
    ['attach-ads'],
    () => saveAds(id, ads),
    'automation-info',
    () => setAds([])
  )
  return { ads, onSelectAds, mutate, isPending }
}

export const useAutomationReels = (id: string) => {
  const [reels, setReels] = useState<
    {
      reelid: string
      media: string
      mediaType:'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
      caption?: string
    }[]
  >([])

  const onSelectReel = (reel: {
    reelid: string
    media: string
    mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM'
    caption?: string
  }) => {
    console.log(reel,'reel')
    setReels((prevItems) => {
      if (prevItems.find((r) => r.reelid === reel.reelid)) {
        return prevItems.filter((item) => item.reelid !== reel.reelid)
      } else {
        return [...prevItems, reel]
      }
    })
  }

  const { mutate, isPending } = useMutationData(
    ['attach-reels'],
    () => saveReels(id, reels),
    'automation-info',
    () => setReels([])
  )
  return { reels, onSelectReel, mutate, isPending }
}

export const useAutomationStories = (id: string) => {
  const [stories, setStories] = useState<
    {
      storieid: string
      // caption?: string
      media: string
      mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM"
    }[]
  >([])
// console.log(stories,'stories')
  const onSelectStories = (storie: {
    storieid: string
    // caption?: string
    media: string
    mediaType:  "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM"
  }) => {
    setStories((prevItems) => {
      if (prevItems.find((r) => r.storieid === storie.storieid)) {
        return prevItems.filter((item) => item.storieid !== storie.storieid)
      } else {
        return [...prevItems, storie]
      }
    })
  }

  const { mutate, isPending } = useMutationData(
    ['attach-stories'],
    () => saveStories(id, stories),
    'automation-info',
    () => setStories([])
  )
  return { stories, onSelectStories, mutate, isPending }
}