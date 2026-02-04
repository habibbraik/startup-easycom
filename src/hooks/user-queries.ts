import {
  getAllAutomations,
  getAllProductsAu,
  getAutomationInfo,
  getProfilePosts,
  getProfilePosts2,
  getProfileReels,
  getProfileStories,
  // getProfileReels,
} from '@/actions/automations'
import { onUserInfo } from '@/actions/user'
import { useQuery } from '@tanstack/react-query'

export const useQueryAutomations = () => {
  const AllAutomations = async () => await getAllAutomations()
  console.log('AllAutomations',AllAutomations)
  return useQuery({
    queryKey: ['user-automations'],
    queryFn: AllAutomations,
  })
}


export const useQueryProducts = () => {
  const AllProducts = async () => await getAllProductsAu()
  return useQuery({
    queryKey: ['user-products'],
    queryFn: AllProducts,
  })
}
export const useQueryAutomation = (id: string) => {
  return useQuery({
    queryKey: ['automation-info'],
    queryFn: () => getAutomationInfo(id),
  })
}

export const useQueryUser = () => {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: onUserInfo,
  })
}

export const useQueryAutomationPosts = () => {
  const fetchPosts = async () => await getProfilePosts()
  return useQuery({
    queryKey: ['instagram-media'],
    queryFn: fetchPosts,
  })
}

export const useQueryAutomationAds = () => {
  const fetchPosts2 = async () => await getProfilePosts2()
  return useQuery({
    queryKey: ['ads-media'],
    queryFn: fetchPosts2,
  })
}



export const useQueryAutomationReels = () => {
  const fetchReels = async () => await getProfileReels()
  return useQuery({
    queryKey: ['instagram-reels'],
    queryFn: fetchReels,
  })
}


export const useQueryAutomationStories = () => {
  const fetchStories = async () => await getProfileStories()
  return useQuery({
    queryKey: ['instagram-stories'],
    queryFn: fetchStories,
  })
}

