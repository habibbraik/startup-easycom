'use client'

import { Button } from '@/components/ui/button'
import React, { useMemo } from 'react'
import Loader from '../loader'
import { AutomationDuoToneWhite } from '@/icons'
import { useCreateProduct } from '@/hooks/use-automations'
import { v4 } from 'uuid'

type Props = {}

const CreateProduct = (props: Props) => {
const mutationId = useMemo(() => v4(), [])

const { isPending, mutate } = useCreateProduct(mutationId)

return (
    <Button
      className="lg:px-10 py-6 bg-gradient-to-br hover:opacity-80 text-white rounded-full from-[#3352CC] font-medium to-[#1C2D70]"
      onClick={() =>
        mutate({
          name:'',
          features:'',
          competitors:'',
          price:'',
          description:'',
          type:'',
          linkOfLanding:'',
          id: mutationId,
          createdAt: new Date(),
        })
      }
    >
      <Loader state={isPending}>
        <AutomationDuoToneWhite />
        <p className="lg:inline hidden">Add Product</p>
      </Loader>
    </Button>
  )
}

export default CreateProduct
