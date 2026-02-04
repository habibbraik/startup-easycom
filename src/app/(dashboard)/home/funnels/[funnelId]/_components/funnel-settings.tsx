import React from 'react'

import { Funnel } from '@prisma/client'

import FunnelForm from '@/components/forms/funnel-form'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import FunnelProductsTable from './funnel-products-table'
import { currentUser } from '@/lib/auth'

interface FunnelSettingsProps {
  defaultData: Funnel
}
const products = [
  {
    id: 'prod_001',
    name: 'Basic Website Package',
    imageUrl: '../../../../../../assets/react.svg',
    price: 199,
    recurring: false,
  },
  {
    id: 'prod_002',
    name: 'Monthly SEO Service',
    imageUrl: '../../../../../../assets/react.svg',
    price: 99,
    recurring: true,
  },
  {
    id: 'prod_003',
    name: 'Logo Design',
    imageUrl: '../../../../../../assets/react.svg',
    price: 49,
    recurring: false,
  },
  {
    id: 'prod_004',
    name: 'Hosting Plan - Annual',
    imageUrl: '../../../../../../assets/react.svg',
    price: 120,
    recurring: true,
  },
  {
    id: 'prod_005',
    name: 'Social Media Setup',
    imageUrl: '../../../../../../assets/react.svg',
    price: 75,
    recurring: false,
  },
]

const FunnelSettings: React.FC<FunnelSettingsProps> = async ({
  defaultData,
}) => {
  const user = await currentUser()


  return (
    <div className="flex gap-4 flex-col xl:!flex-row">
      <Card className="flex-1 flex-shrink">
        <CardHeader>
          <CardTitle>Funnel Products</CardTitle>
          <CardDescription>
            Select the products and services you wish to sell on this funnel.
            You can sell one time and recurring products too.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <>

              <FunnelProductsTable
                defaultData={defaultData}
                products={products}
              />

          </>
        </CardContent>
      </Card>

      <FunnelForm
        userId={user?.id as string}
        defaultData={defaultData}
      />
    </div>
  )
}

export default FunnelSettings
