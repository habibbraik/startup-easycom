// 'use client'
// import Loading from '@/components/global/loading'
// import { Badge } from '@/components/ui/badge'
// import { toast } from '@/components/ui/use-toast'
// import { EditorBtns } from '@/lib/constants'
// import { getFunnel } from '@/actions/funnels'
// // import { getStripe } from '@/lib/stripe/stripe-client'
// import { EditorElement, useEditor } from '@/providers/editor/editor-provider'
// // import {
// //   EmbeddedCheckout,
// //   EmbeddedCheckoutProvider,
// // } from '@stripe/react-stripe-js'
// import clsx from 'clsx'
// import { Trash } from 'lucide-react'
// import { useRouter } from 'next/navigation'
// import React, { useEffect, useMemo, useState } from 'react'

// type Props = {
//   element: EditorElement
// }

// const Checkout = (props: Props) => {
//   const { dispatch, state,funnelId, pageDetails } = useEditor()
//   const router = useRouter()
//   const [clientSecret, setClientSecret] = useState('')
//   const [livePrices, setLivePrices] = useState([])
//   const [subAccountConnectAccId, setSubAccountConnectAccId] = useState('')
//   const options = useMemo(() => ({ clientSecret }), [clientSecret])
//   const styles = props.element.styles

//   // useEffect(() => {
//   //   if (!subaccountId) return
//   //   const fetchData = async () => {
//   //     const subaccountDetails = await getSubaccountDetails(subaccountId)
//   //     if (subaccountDetails) {
//   //       if (!subaccountDetails.connectAccountId) return
//   //       setSubAccountConnectAccId(subaccountDetails.connectAccountId)
//   //     }
//   //   }
//   //   fetchData()
//   // }, [subaccountId])

//   useEffect(() => {
//     if (funnelId) {
//       const fetchData = async () => {
//         const funnelData = await getFunnel(funnelId)
//         setLivePrices(JSON.parse(funnelData?.liveProducts || '[]'))
//       }
//       fetchData()
//     }
//   }, [funnelId])

//   // useEffect(() => {
//   //   if (livePrices.length && subaccountId && subAccountConnectAccId) {
//   //     const getClientSercet = async () => {
//   //       try {
//   //         const body = JSON.stringify({
//   //           subAccountConnectAccId,
//   //           prices: livePrices,
//   //           subaccountId,
//   //         })
//   //         const response = await fetch(
//   //           `${process.env.NEXT_PUBLIC_URL}api/stripe/create-checkout-session`,
//   //           {
//   //             method: 'POST',
//   //             headers: { 'Content-Type': 'application/json' },
//   //             body,
//   //           }
//   //         )
//   //         const responseJson = await response.json()
//   //         console.log(responseJson)
//   //         if (!responseJson) throw new Error('somethign went wrong')
//   //         if (responseJson.error) {
//   //           throw new Error(responseJson.error)
//   //         }
//   //         if (responseJson.clientSecret) {
//   //           setClientSecret(responseJson.clientSecret)
//   //         }
//   //       } catch (error) {
//   //         toast({
//   //           open: true,
//   //           className: 'z-[100000]',
//   //           variant: 'destructive',
//   //           title: 'Oppse!',
//   //           //@ts-ignore
//   //           description: error.message,
//   //         })
//   //       }
//   //     }
//   //     getClientSercet()
//   //   }
//   // }, [livePrices, subaccountId, subAccountConnectAccId])

//   const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
//     if (type === null) return
//     e.dataTransfer.setData('componentType', type)
//   }

//   const handleOnClickBody = (e: React.MouseEvent) => {
//     e.stopPropagation()
//     dispatch({
//       type: 'CHANGE_CLICKED_ELEMENT',
//       payload: {
//         elementDetails: props.element,
//       },
//     })
//   }

//   const goToNextPage = async () => {
//     if (!state.editor.liveMode) return
//     const funnelPages = await getFunnel(funnelId)
//     if (!funnelPages || !pageDetails) return
//     if (funnelPages.FunnelPages.length > pageDetails.order + 1) {
//       console.log(funnelPages.FunnelPages.length, pageDetails.order + 1)
//       const nextPage = funnelPages.FunnelPages.find(
//         (page) => page.order === pageDetails.order + 1
//       )
//       if (!nextPage) return
//       router.replace(
//         `${process.env.NEXT_PUBLIC_SCHEME}${funnelPages.subDomainName}.${process.env.NEXT_PUBLIC_DOMAIN}/${nextPage.pathName}`
//       )
//     }
//   }

//   const handleDeleteElement = () => {
//     dispatch({
//       type: 'DELETE_ELEMENT',
//       payload: { elementDetails: props.element },
//     })
//   }

//   return (
//     <div
//       style={styles}
//       draggable
//       onDragStart={(e) => handleDragStart(e, 'contactForm')}
//       onClick={handleOnClickBody}
//       className={clsx(
//         'p-[2px] w-full m-[5px] relative text-[16px] transition-all flex items-center justify-center',
//         {
//           '!border-blue-500':
//             state.editor.selectedElement.id === props.element.id,

//           '!border-solid': state.editor.selectedElement.id === props.element.id,
//           'border-dashed border-[1px] border-slate-300': !state.editor.liveMode,
//         }
//       )}
//     >
//       {state.editor.selectedElement.id === props.element.id &&
//         !state.editor.liveMode && (
//           <Badge className="absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg ">
//             {state.editor.selectedElement.name}
//           </Badge>
//         )}

//       <div className="border-none transition-all w-full">
//         <div className="flex flex-col gap-4 w-full">
//           {options.clientSecret && subAccountConnectAccId && (
//             <div className="text-white">
//               {/* <EmbeddedCheckoutProvider
//                 stripe={getStripe(subAccountConnectAccId)}
//                 options={options}
//               >
//                 <EmbeddedCheckout />
//               </EmbeddedCheckoutProvider> */}
//             </div>
//           )}

//           {!options.clientSecret && (
//             <div className="flex items-center justify-center w-full h-40">
//               <Loading />
//             </div>
//           )}
//         </div>
//       </div>

//       {state.editor.selectedElement.id === props.element.id &&
//         !state.editor.liveMode && (
//           <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold  -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
//             <Trash
//               className="cursor-pointer"
//               size={16}
//               onClick={handleDeleteElement}
//             />
//           </div>
//         )}
//     </div>
//   )
// }

// export default Checkout

'use client'
import React, { useEffect, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { toast } from '@/components/ui/use-toast'
import { EditorBtns } from '@/lib/constants'
import { getFunnel } from '@/actions/funnels'
import clsx from 'clsx'
import { Trash } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Loading from '@/components/global/loading'
import { EditorElement, useEditor } from '@/providers/editor/editor-provider'

// Import your FunnelProductsTable component:
import FunnelProductsTable2 from '../../../../../../[funnelId]/_components/funnel-products-table2'

// This example dummy products list uses a structure similar to your original FunnelProductsTable.
// const dummyProducts = [
//   {
//     id: 'prod_001',
//     name: 'Basic Website Package',
//     imageUrl: '/assets/react.svg',
//     price: 199,
//     recurring: false,
//   },
//   {
//     id: 'prod_002',
//     name: 'Monthly SEO Service',
//     imageUrl: '/assets/react.svg',
//     price: 99,
//     recurring: true,
//   },
//   {
//     id: 'prod_003',
//     name: 'Logo Design',
//     imageUrl: '/assets/react.svg',
//     price: 49,
//     recurring: false,
//   },
//   {
//     id: 'prod_004',
//     name: 'Hosting Plan - Annual',
//     imageUrl: '/assets/react.svg',
//     price: 120,
//     recurring: true,
//   },
//   {
//     id: 'prod_005',
//     name: 'Social Media Setup',
//     imageUrl: '/assets/react.svg',
//     price: 75,
//     recurring: false,
//   },
// ]

type Props = {
  element: EditorElement
}

const Checkout: React.FC<Props> = (props) => {
  const { dispatch, state, funnelId, pageDetails } = useEditor()
  const router = useRouter()
  const [funnelData, setFunnelData] = useState<any>(null) // replace any with your Funnel type if available
  const styles = props.element.styles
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
  // Fetch the funnel details which include liveProducts.
  useEffect(() => {
    if (funnelId) {
      const fetchData = async () => {
        const data = await getFunnel(funnelId)
        setFunnelData(data)
      }
      fetchData()
    }
  }, [funnelId])

  // This function is your original drag handler.
  const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation()
    dispatch({
      type: 'CHANGE_CLICKED_ELEMENT',
      payload: {
        elementDetails: props.element,
      },
    })
  }

  const goToNextPage = async () => {
    if (!state.editor.liveMode || !funnelData || !pageDetails) return
    if (funnelData.FunnelPages.length > pageDetails.order + 1) {
      const nextPage = funnelData.FunnelPages.find(
        (page: any) => page.order === pageDetails.order + 1
      )
      if (!nextPage) return
      router.replace(
        `${process.env.NEXT_PUBLIC_SCHEME}${funnelData.subDomainName}.${process.env.NEXT_PUBLIC_DOMAIN}/${nextPage.pathName}`
      )
    }
  }

  const handleDeleteElement = () => {
    dispatch({
      type: 'DELETE_ELEMENT',
      payload: { elementDetails: props.element },
    })
  }


  // Parse the funnel's liveProducts JSON.

//   const liveSelections: { productId: string; recurring: boolean }[] = JSON.parse(funnelData?.liveProducts)

// const recurringProductIds = liveSelections.reduce<string[]>((acc, item) => {
//   if (item.recurring) {
//     acc.push(item.productId)
//   }
//   return acc
// }, [])
// const recurringProducts = products.filter((prod) =>
//   recurringProductIds.includes(prod.id)
// )
const recurringProducts = products.filter(prod => {
  return prod.recurring === true;
});

// console.log(recurringProducts)

  return (
    <div
      style={styles}
      draggable
      onDragStart={(e) => handleDragStart(e, 'contactForm')}
      onClick={handleOnClickBody}
      className={clsx(
        'p-[2px] w-full m-[5px] relative text-[16px] transition-all flex items-center justify-center',
        {
          '!border-blue-500':
            state.editor.selectedElement.id === props.element.id,
          '!border-solid': state.editor.selectedElement.id === props.element.id,
          'border-dashed border-[1px] border-slate-300': !state.editor.liveMode,
        }
      )}
    >
      {state.editor.selectedElement.id === props.element.id &&
        !state.editor.liveMode && (
          <Badge className="absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg ">
            {state.editor.selectedElement.name}
          </Badge>
        )}

      <div className="border-none transition-all w-full">
        <div className="flex flex-col gap-4 w-full">

          {funnelData ? (
            <FunnelProductsTable2 defaultData={funnelData} products={recurringProducts} goToNextPage={goToNextPage} />
          ) : (
            <div className="flex items-center justify-center w-full h-40">
              <Loading />
            </div>
          )}
        </div>
      </div>

      {state.editor.selectedElement.id === props.element.id &&
        !state.editor.liveMode && (
          <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold  -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
            <Trash
              className="cursor-pointer"
              size={16}
              onClick={handleDeleteElement}
            />
          </div>
        )}
    </div>
  )
}

export default Checkout
