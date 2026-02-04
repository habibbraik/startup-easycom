  "use client"
  import React, { useState } from 'react'
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table'
  import Image from 'next/image'
  import {
    saveActivityLogsNotification,
    updateFunnelProducts,
  } from '@/actions/funnels'
  import { Funnel } from '@prisma/client'
  import { useRouter } from 'next/navigation'
  import { Input } from '@/components/ui/input'
  import { Button } from '@/components/ui/button'

  interface FunnelProductsTableProps {
    defaultData: Funnel
    products: { id: string; name: string; imageUrl: string; price: number; recurring: boolean }[],
    goToNextPage: any
  }

  const FunnelProductsTable2: React.FC<FunnelProductsTableProps> = ({
    products,
    defaultData,
    goToNextPage,
  }) => {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [liveProducts, setLiveProducts] = useState<{
      productId: string
      recurring: boolean
    }[]>(JSON.parse(defaultData.liveProducts || '[]'))

    const handleSaveProducts = async () => {
      setIsLoading(true)
      // const response = await updateFunnelProducts(
      //   JSON.stringify(liveProducts),
      //   defaultData.id
      // )
      // await saveActivityLogsNotification({
      //   description: `Update funnel products | ${response.name}`,
      //   userId: defaultData.userId,
      // })
      // const response = await addProducts(
      //   JSON.stringify(liveProducts),
      //   defaultData.userId,
      // )
      console.log("success")
      setIsLoading(false)
      await goToNextPage()
      router.refresh()
    }

    const handleAddProduct = (product: { id: string; recurring: boolean }) => {
      const productIdExists = liveProducts.find(
        (prod) => prod.productId === product.id
      )
      productIdExists
        ? setLiveProducts(
            liveProducts.filter((prod) => prod.productId !== product.id)
          )
        : setLiveProducts([
            ...liveProducts,
            {
              productId: product.id,
              recurring: product.recurring,
            },
          ])
    }

    return (
      <>
        <Table className="bg-card border-[1px] border-border rounded-md">
          <TableHeader className="rounded-md">
            <TableRow>
              <TableHead>Live</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Interval</TableHead>
              <TableHead className="text-right">Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="font-medium truncate">
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>
                  <Input
                    defaultChecked={!!liveProducts.find((prod) => prod.productId === product.id)}
                    onChange={() => handleAddProduct(product)}
                    type="checkbox"
                    className="w-4 h-4"
                  />
                </TableCell>
                <TableCell>
                  <Image
                    alt="product Image"
                    height={60}
                    width={60}
                    src={product.imageUrl}
                  />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.recurring ? 'Recurring' : 'One Time'}</TableCell>
                <TableCell className="text-right">${product.price}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Button
          disabled={isLoading}
          onClick={handleSaveProducts}
          className="mt-4"
        >
          add Products
        </Button>
      </>
    )
  }

  export default FunnelProductsTable2
