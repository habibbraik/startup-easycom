"use client";
import ProductCards2 from '@/components/productCards/ProductCards2';
import styles from '../productsStatics.module.css';

import { useMemo } from 'react';
import { useMutationDataState } from '@/hooks/use-mutation-data';
import { useQueryAutomations } from '@/hooks/user-queries';
const AllProductCards2 = ({sales}) => {
      const { data ,isLoading} = useQueryAutomations()
        const { latestVariable } = useMutationDataState(['create-automation'])
        console.log(latestVariable)
        console.log('data',data)

        const optimisticUiData = useMemo(() => {
          if ((latestVariable && latestVariable?.variables &&  data)) {
            const test = [latestVariable.variables, ...data.data]
            return { data: test }
          }
          return data || { data: [] }
        }, [latestVariable, data])
        if (isLoading) {
          return (
            <div className="h-[70vh] flex justify-center items-center">
              <p className="text-lg text-gray-400">Loading...</p>
            </div>
          )
        }
        if (data?.status !== 200 || data.data.length <= 0) {
          return (
            <div className="h-[70vh] flex justify-center items-center flex-col gap-y-3">
              <h3 className="text-lg text-gray-400">No Automations </h3>
             no one
            </div>
          )
        }

  return (
    <div className={styles.productCardsItems}>
         {optimisticUiData.data!.map((automation) => {
          const hasAllTypes =
          automation.ads?.length > 0 ||
          automation.posts?.length > 0 ||
          automation.reels?.length > 0;

        if (!hasAllTypes) {
          return null;
        }
        const id =
        automation.ads?.[0]?.adId ||
        automation.posts?.[0]?.postid ||
        automation.reels?.[0]?.reelid;
        return <ProductCards2  key={automation.id} id={automation.id} sales={sales} createdTime={automation?.createdAt} />
      })}
            </div>
  )
}

export default AllProductCards2
